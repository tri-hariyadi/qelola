import { IDataError } from '@/types/api';

export class ApiRequestTimeoutError extends Error {
  constructor(message = 'Request timed out') {
    super(message);
    this.name = 'RequestTimeoutError';
  }
}

export class ApiError<T = IDataError> extends Error {
  readonly code: string;
  readonly data?: T | null;
  readonly errors?: unknown;

  constructor({
    message = '',
    code,
    data,
    errors,
  }: {
    message: string;
    code: string;
    data?: T | null;
    errors?: unknown;
  }) {
    super(message);
    this.code = code;
    this.data = data;
    this.errors = errors;
  }
}
