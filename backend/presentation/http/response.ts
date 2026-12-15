import { NextResponse } from 'next/server';

import { ApiErrorResponse, ApiSuccessResponse } from '@/types/api';
import Constant from '@constants/constant';

interface IResponseSuccessParam<T = Any> {
  code?: string;
  data: T;
  message?: string;
  meta?: Record<string, unknown>;
}

interface IResponseErrorParam<T = Any> extends Omit<IResponseSuccessParam, 'data' | 'meta'> {
  data?: T;
  errors?: unknown;
}

class AppResponse {
  public static success<T>({
    code = Constant.RC_SUCCESS,
    data,
    message = 'Success',
    meta,
  }: IResponseSuccessParam<T>): NextResponse<ApiSuccessResponse<T>> {
    return NextResponse.json({ code, message, data, ...(meta ? { meta } : {}) }, { status: 200 });
  }

  public static error({
    code = Constant.RC12,
    data = null,
    message = 'Failed',
    errors,
  }: IResponseErrorParam): NextResponse<ApiErrorResponse> {
    return NextResponse.json({ code, message, data, errors }, { status: 200 });
  }
}

export default AppResponse;
