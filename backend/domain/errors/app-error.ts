import { IDataError } from '@/types/api';
import Constant from '@constants/constant';

interface AppErrorParam {
  message: string;
  data?: IDataError | null;
  errors?: unknown;
}

export abstract class AppError {
  abstract readonly code: string;
  abstract readonly name: string;
  readonly message: string;
  readonly errors?: unknown;
  readonly data?: IDataError | null;

  constructor(param: AppErrorParam) {
    this.message = param.message;
    this.data = param.data;
    this.errors = param.errors;
  }
}

export class ValidationError extends AppError {
  readonly name = 'ValidationError';
  readonly code = Constant.RC24;
}

export class UnauthorizedError extends AppError {
  readonly name = 'UnauthorizedError';
  readonly code = Constant.RC_SESSION_END;
}

export class RateLimitError extends AppError {
  readonly name = 'RateLimitError';
  readonly code = Constant.RC_HIT_EXCEED;
}

export class GeneralError extends AppError {
  readonly name = 'GeneralError';
  readonly code = Constant.RC12;
}

export class FirebaseAppError extends AppError {
  readonly name = 'FirebaseError';
  readonly code = Constant.RCFBR;
}
