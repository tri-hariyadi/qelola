import type { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form';

import Api from '@/client/lib/api';

type ServerFieldErrors = Record<string, string | string[] | null | undefined>;

const isFieldErrors = (value: unknown): value is ServerFieldErrors =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

abstract class RemoteDataSource extends Api {
  protected handleError() {}

  protected applyServerErrors<T extends FieldValues>(
    setError: UseFormSetError<T>,
    errors: unknown,
  ): boolean {
    if (!isFieldErrors(errors)) {
      return false;
    }

    let applied = false;

    for (const [field, raw] of Object.entries(errors)) {
      const message = Array.isArray(raw) ? raw[0] : raw;

      if (!message) {
        continue;
      }

      setError(field as FieldPath<T>, { type: 'server', message });
      applied = true;
    }

    return applied;
  }
}

export default RemoteDataSource;
