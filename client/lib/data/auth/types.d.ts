import { ApiResult } from '@/client/lib/api/types';
import { TAuthResponse } from '@/client/lib/data/auth/response-schema';
import { RequestParams } from '@/client/lib/data/types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  firstName: string;
  lastName?: string;
}

export interface IAuthRemoteDataSource {
  register(params: RequestParams<RegisterPayload>): Promise<ApiResult<TAuthResponse>>;
  login(params: RequestParams<LoginPayload>): Promise<ApiResult<TAuthResponse>>;
  logout(): Promise<string>;
}
