import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { ApiErrorResponse } from '@/backend/types/api';
import { AppError, GeneralError, ValidationError } from '@domain/errors/app-error';
import Log from '@infra/logging/logger';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import AppResponse from '@presentation/http/response';

function handleApiError(error: unknown): NextResponse<ApiErrorResponse> {
  if (error instanceof AppError) {
    Log.e(error.name, { message: error.message, errors: error.errors });
    return AppResponse.error(error);
  }

  if (error instanceof ZodError) {
    const errors = error.issues.reduce<Record<string, string>>((acc, issue) => {
      const field = issue.path.join('.');

      if (!acc[field]) {
        acc[field] = issue.message;
      }

      return acc;
    }, {});

    Log.e('ZodError', { message: 'Zod validation error', issues: error.issues });

    return AppResponse.error(
      new ValidationError({
        message: error.issues[0]?.message ?? 'Invalid request',
        errors,
      }),
    );
  }

  Log.e('INTERNAL SERVER ERROR - Unhandled error', {
    error: error instanceof Error ? error.stack : String(error),
  });
  return AppResponse.error(
    new GeneralError({
      message: t('unhandled_error_desc'),
      data: AppData.internalSystemError,
    }),
  );
}

export default handleApiError;
