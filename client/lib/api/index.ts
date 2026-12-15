import apiRegister, { ApiNameKey } from '@/client/lib/data/apiRegister';
import { ApiSuccessResponse, IDataError } from '@/types/api';
import Constant from '@constants/constant';

import { ApiError, ApiRequestTimeoutError } from './api-error';
import {
  ApiEnvelope,
  ApiFailure,
  ApiResult,
  IApiRequestParams,
  IRefreshToken,
  JsonConfig,
  QueryParams,
  RequestOptions,
} from './types';

class Api {
  private readonly API_BASE_URL = 'http://localhost:3000/api/v1/';
  private readonly REFRESH_PATH = 'auth/refresh';

  private readonly REQUEST_TIMEOUT_MS = 15_000;
  private readonly REFRESH_TIMEOUT_MS = 10_000;

  private refreshPromise: Promise<void> | null = null;

  constructor(private readonly getLanguage: () => string) {}

  // ---------------------------------------------------------------------------
  // Response helpers
  // ---------------------------------------------------------------------------

  private isJsonContentType(headers: Headers): boolean {
    return headers.get('content-type')?.includes('application/json') ?? false;
  }

  private isEnvelope<T, TE>(value: unknown): value is ApiEnvelope<T, TE> {
    return (
      typeof value === 'object' &&
      value !== null &&
      typeof (value as { code?: unknown }).code === 'string'
    );
  }

  private isSuccessBody<T, TE>(body: ApiEnvelope<T, TE>): body is ApiSuccessResponse<T> {
    return body.code === Constant.RC_SUCCESS;
  }

  private async parseResponse<T, TE>(response: Response): Promise<ApiEnvelope<T, TE> | null> {
    if (!this.isJsonContentType(response.headers)) {
      return null;
    }

    try {
      const json: unknown = await response.json();
      return this.isEnvelope<T, TE>(json) ? json : null;
    } catch {
      return null;
    }
  }

  private buildUrl(path: ApiNameKey, query?: QueryParams): string {
    const url = `${this.API_BASE_URL}${apiRegister[path]}`;
    if (!query) return url;

    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      // skip empty values so optional params (like `cursor`) are simply omitted
      if (value !== undefined && value !== null && value !== '') {
        search.set(key, String(value));
      }
    }

    const queryString = search.toString();
    return queryString ? `${url}?${queryString}` : url;
  }

  private fail<TE>(
    code: string,
    message: string,
    data?: TE | null,
    errors?: unknown,
  ): ApiFailure<TE> {
    return { success: false, code, message, data: data ?? null, errors };
  }

  private toResult<T, TE>(body: ApiEnvelope<T, TE> | null, response: Response): ApiResult<T, TE> {
    if (!body) {
      return this.fail<TE>(Constant.RC12, `Unexpected response (HTTP ${response.status})`);
    }

    if (this.isSuccessBody(body)) {
      return {
        success: true,
        code: body.code,
        message: body.message,
        data: body.data,
        meta: body.meta,
      };
    }

    return this.fail<TE>(body.code, body.message, body.data, body.errors);
  }

  private toFailure<TE>(error: unknown, signal?: AbortSignal | null): ApiFailure<TE> {
    if (error instanceof ApiError) {
      return this.fail<TE>(error.code, error.message, error.data, error.errors);
    }

    if (error instanceof ApiRequestTimeoutError) {
      return this.fail<TE>(Constant.RC_TIMEOUT, error.message);
    }

    if (signal?.aborted || (error instanceof DOMException && error.name === 'AbortError')) {
      return this.fail<TE>(Constant.RC_ABORTED, 'Request aborted');
    }

    return this.fail<TE>(Constant.RC12, error instanceof Error ? error.message : 'Network error');
  }

  private serializeBody(params: IApiRequestParams): BodyInit | undefined {
    if (params.isMultipart) {
      return params.payload;
    }

    return params.payload === undefined ? undefined : JSON.stringify(params.payload);
  }

  // ---------------------------------------------------------------------------
  // Fetch + timeout
  // ---------------------------------------------------------------------------

  private createRequestSignal(externalSignal: AbortSignal | null | undefined, timeoutMs: number) {
    const controller = new AbortController();
    let timedOut = false;

    const onExternalAbort = () => {
      controller.abort(externalSignal?.reason);
    };

    if (externalSignal?.aborted) {
      onExternalAbort();
    } else {
      externalSignal?.addEventListener('abort', onExternalAbort, { once: true });
    }

    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    return {
      signal: controller.signal,
      didTimeout: () => timedOut,
      cleanup: () => {
        clearTimeout(timer);
        externalSignal?.removeEventListener('abort', onExternalAbort);
      },
    };
  }

  private async fetchWithTimeout(
    url: string,
    init: RequestInit,
    timeoutMs: number,
  ): Promise<Response> {
    const timeout = this.createRequestSignal(init.signal, timeoutMs);

    try {
      return await fetch(url, { ...init, signal: timeout.signal });
    } catch (error) {
      if (timeout.didTimeout()) {
        throw new ApiRequestTimeoutError();
      }

      throw error;
    } finally {
      timeout.cleanup();
    }
  }

  // ---------------------------------------------------------------------------
  // Session refresh
  // ---------------------------------------------------------------------------
  private async refreshAccessToken(): Promise<void> {
    const response = await this.fetchWithTimeout(
      `${this.API_BASE_URL}${this.REFRESH_PATH}`,
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      },
      this.REFRESH_TIMEOUT_MS,
    );

    const body = await this.parseResponse<IRefreshToken, IDataError>(response);

    if (!body) {
      throw new ApiError({
        code: Constant.RC12,
        message: `Unexpected refresh response (HTTP ${response.status})`,
      });
    }

    if (this.isSuccessBody(body)) {
      return;
    }

    throw new ApiError({
      code: body.code,
      message: body.message,
      data: body.data,
      errors: body.errors,
    });
  }

  private refreshSession(): Promise<void> {
    this.refreshPromise ??= this.refreshAccessToken().finally(() => {
      this.refreshPromise = null;
    });

    return this.refreshPromise;
  }

  private async retryAfterRefresh<T, TE>(
    path: ApiNameKey,
    options: RequestOptions,
  ): Promise<ApiResult<T, TE>> {
    try {
      await this.refreshSession();
    } catch (error) {
      return this.toFailure<TE>(error, options.signal);
    }

    // The refresh might complete after the caller cancels the request.
    if (options.signal?.aborted) {
      return this.fail<TE>(Constant.RC_ABORTED, 'Request aborted');
    }

    return this.request<T, TE>(path, options, true);
  }

  // ---------------------------------------------------------------------------
  // Core request
  // ---------------------------------------------------------------------------

  private async request<T, TE = IDataError>(
    path: ApiNameKey,
    options: RequestOptions = {},
    isRetry = false,
  ): Promise<ApiResult<T, TE>> {
    const { query, ...init } = options;
    const url = this.buildUrl(path, query);
    const headers = new Headers(init.headers);

    if (!headers.has('Content-Type') && init.body != null && !(init.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }

    if (!headers.has('accept-language')) {
      headers.set('accept-language', this.getLanguage());
    }

    const requestInit: RequestInit = { ...init, headers, credentials: 'include' };

    try {
      const response = await this.fetchWithTimeout(url, requestInit, this.REQUEST_TIMEOUT_MS);
      const body = await this.parseResponse<T, TE>(response);

      if (body?.code === Constant.RC_SESSION_END && !isRetry && !path.includes(this.REFRESH_PATH)) {
        return await this.retryAfterRefresh<T, TE>(path, options);
      }

      return this.toResult(body, response);
    } catch (error) {
      return this.toFailure<TE>(error, init.signal);
    }
  }

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  protected get<T, TE = IDataError>(
    url: ApiNameKey,
    options?: { query?: QueryParams; signal?: AbortSignal },
  ) {
    return this.request<T, TE>(url, { method: 'GET', ...options });
  }

  protected post<T, TE = IDataError>(params: IApiRequestParams) {
    return this.request<T, TE>(params.url, { method: 'POST', body: this.serializeBody(params) });
  }

  protected put<T, TE = IDataError>(params: IApiRequestParams) {
    return this.request<T, TE>(params.url, { method: 'PUT', body: this.serializeBody(params) });
  }

  protected delete<T, TE = IDataError>(params: Omit<JsonConfig, 'isMultipart'>) {
    return this.request<T, TE>(params.url, { method: 'DELETE', body: this.serializeBody(params) });
  }
}

export default Api;
