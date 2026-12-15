import { NextRequest } from 'next/server';

import container from '@app/container';
import RegisterUserUseCase from '@application/usecases/auth/register-user.usecase';
import { checkRateLimit } from '@infra/rate-limit/rate-limiter';
import { setAuthCookies } from '@lib/cookies';
import { issueSession } from '@lib/issue-session';
import AppResponse from '@presentation/http/response';
import { withErrorHandling } from '@presentation/middleware/auth';
import { registerSchema } from '@presentation/validators/auth.shema';

export const POST = withErrorHandling(async (request: NextRequest) => {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  checkRateLimit(`register:${ip}`, 5, 60_000);

  const body = registerSchema().parse(await request.json());
  const user = await container.resolve<RegisterUserUseCase>('RegisterUserUseCase').execute(body);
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
