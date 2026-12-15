export interface IDataError {
  error_type: 'bottom_sheet' | 'toast';
  image_name?: string;
  image_path?: string;
  title: string;
  description: string;
  is_dismissable: boolean;
  buttons: Array<{
    title: string;
    action: 'refresh' | 'dismiss';
    type: 'primary' | 'outline';
  }>;
}

export interface ApiSuccessResponse<T> {
  code: string;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse<TE = IDataError> {
  code: string;
  message: string;
  data?: TE | null;
  errors?: unknown;
}
