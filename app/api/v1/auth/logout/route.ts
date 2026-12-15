import { NextRequest } from 'next/server';

import container from '@app/container';
import LogoutUserUseCase from '@application/usecases/auth/logout-user.usecase';
import Constant from '@constants/constant';
import { clearAuthCookies } from '@lib/cookies';
import AppResponse from '@presentation/http/response';
import { withErrorHandling } from '@presentation/middleware/auth';

export const POST = withErrorHandling(async (request: NextRequest) => {
  const cookieToken = request.cookies.get(Constant.AUTH_COOKIE_NAMES.REFRESH_TOKEN)?.value;
  const body = await request.json().catch(() => ({}));
  const refreshToken = cookieToken ?? body.refreshToken;

  if (refreshToken) {
    await container.resolve<LogoutUserUseCase>('LogoutUserUseCase').execute(refreshToken);
  }

  const response = AppResponse.success({ data: 'Logged out successfully' });
  clearAuthCookies(response);
  return response;
});
