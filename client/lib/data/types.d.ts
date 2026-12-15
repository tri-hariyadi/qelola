import type { UseFormSetError } from 'react-hook-form';

export interface RequestParams<T = undefined> {
  payload?: T extends undefined ? { isMockRejected?: boolean } : T & { isMockRejected?: boolean };
  setError?: UseFormSetError<Any>;
  onRetry?: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
}
