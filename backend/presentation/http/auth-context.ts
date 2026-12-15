import { NextRequest } from 'next/server';

import container from '@app/container';
import { AccessTokenPayload } from '@application/port/token-service';
import Constant from '@constants/constant';
import { UnauthorizedError } from '@domain/errors/app-error';
import TokenServiceImpl from '@infra/token-service-impl';

export function getAccessToken(request: NextRequest): string | null {
  const bearer = request.headers.get('authorization');
  if (bearer?.startsWith('Bearer ')) return bearer.slice(7);

  const cookieToken = request.cookies.get(Constant.ACCESS_TOKEN_COOKIE)?.value;
  return cookieToken ?? null;
}

export function getAuthUser(request: NextRequest): AccessTokenPayload {
  const token = getAccessToken(request);
  if (!token) throw new UnauthorizedError({ message: 'Missing access token' });

  return container.resolve(TokenServiceImpl).verifyAccessToken(token);
}
