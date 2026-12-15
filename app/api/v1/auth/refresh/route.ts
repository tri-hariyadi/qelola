import { NextRequest } from 'next/server';

import container from '@app/container';
import RefreshTokenUseCase from '@application/usecases/auth/refresh-token.usecase';
import Constant from '@constants/constant';
import { UnauthorizedError } from '@domain/errors/app-error';
import { setAuthCookies } from '@lib/cookies';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import AppResponse from '@presentation/http/response';
import { withErrorHandling } from '@presentation/middleware/auth';

export const POST = withErrorHandling(async (request: NextRequest) => {
  const cookieToken = request.cookies.get(Constant.AUTH_COOKIE_NAMES.REFRESH_TOKEN)?.value;
  const body = await request.json().catch(() => ({}));
  const refreshToken = cookieToken ?? body.refreshToken;

  if (!refreshToken) {
    throw new UnauthorizedError({
      message: t('invalid_refresh_token'),
      data: AppData.createBtSheetProcessFailed(),
    });
  }

  const tokens = await container.resolve<RefreshTokenUseCase>('RefreshTokenUseCase').execute(refreshToken);
  const response = AppResponse.success({
    data: {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    },
  });

  setAuthCookies(response, tokens);
  return response;
});
