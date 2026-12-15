import { ApiNameKey } from '@/client/lib/data/apiRegister';
import { ApiErrorResponse, ApiSuccessResponse, IDataError } from '@/types/api';

export type ApiSuccess<T> = {
  success: true;
  code: string;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
};

export type ApiFailure<TE = IDataError> = {
  success: false;
  code: string;
  message: string;
  data?: TE | null;
  errors?: unknown;
};

export type ApiResult<T, TE = IDataError> = ApiSuccess<T> | ApiFailure<TE>;

type ApiEnvelope<T, TE> = ApiSuccessResponse<T> | ApiErrorResponse<TE>;

interface MultipartConfig {
  url: ApiNameKey;
  isMultipart: true;
  payload?: FormData;
}

interface JsonConfig {
  url: ApiNameKey;
  isMultipart?: false;
  payload?: ILooseObject;
}

type IApiRequestParams = MultipartConfig | JsonConfig;

export interface IRefreshToken {
  accessToken: string;
  refreshToken: string;
}

type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue>;
export interface RequestOptions extends RequestInit {
  query?: QueryParams;
}
