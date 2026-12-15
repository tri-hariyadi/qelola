import { NextRequest } from 'next/server';

import container from '@app/container';
import LoginUserUseCase from '@application/usecases/auth/login-user.usecase';
import { checkRateLimit } from '@infra/rate-limit/rate-limiter';
import { setAuthCookies } from '@lib/cookies';
import { issueSession } from '@lib/issue-session';
import AppResponse from '@presentation/http/response';
import { withErrorHandling } from '@presentation/middleware/auth';
import { loginSchema } from '@presentation/validators/auth.shema';

export const POST = withErrorHandling(async (request: NextRequest) => {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  checkRateLimit(`login:${ip}`, 10, 60_000); // 10 attempts/minute/IP

  const body = loginSchema().parse(await request.json());
  const user = await container.resolve<LoginUserUseCase>('LoginUserUseCase').execute(body);
  const tokens = await issueSession(user.uid, user.email);

  const response = AppResponse.success({
    data: {
      user: user.toSnapshot(),
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    },
  });

  setAuthCookies(response, tokens);
  return response;
});
