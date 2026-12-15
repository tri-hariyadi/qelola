import jwt from 'jsonwebtoken';
import { createHash } from 'node:crypto';

import { AccessTokenPayload, RefreshTokenPayload, TokenService } from '@application/port/token-service';
import { env } from '@constants/env';
import { UnauthorizedError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = '30d';

class TokenServiceImpl implements TokenService {
  signAccessToken(payload: AccessTokenPayload): string {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: ACCESS_TOKEN_TTL });
  }

  signRefreshToken(payload: RefreshTokenPayload): string {
    return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: REFRESH_TOKEN_TTL });
  }

  verifyAccessToken(token: string): AccessTokenPayload {
    try {
      return jwt.verify(token, env.JWT_ACCESS_SECRET) as unknown as AccessTokenPayload;
    } catch {
      throw new UnauthorizedError({ message: t('invalid_access_token') });
    }
  }

  verifyRefreshToken(token: string): RefreshTokenPayload {
    try {
      return jwt.verify(token, env.JWT_REFRESH_SECRET) as unknown as RefreshTokenPayload;
    } catch {
      throw new UnauthorizedError({ message: t('invalid_refresh_token') });
    }
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}

export default TokenServiceImpl;
