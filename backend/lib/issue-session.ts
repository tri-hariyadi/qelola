import container from '@app/container';
import { AuthTokens } from '@application/dto/auth-dto';
import { TokenService } from '@application/port/token-service';
import Constant from '@constants/constant';
import { AuthRepository } from '@domain/repositories/auth-repository';

/**
 * Shared by both /auth/register and /auth/login — issuing a session is
 * the same operation regardless of how the user just proved their
 * identity, so it's factored out once rather than duplicated.
 */
export async function issueSession(uid: string, email: string): Promise<AuthTokens> {
  const tokenId = crypto.randomUUID();
  const tokenService = container.resolve<TokenService>('TokenService');
  const accessToken = tokenService.signAccessToken({ uid, email });
  const refreshToken = tokenService.signRefreshToken({ uid, tokenId });

  await container.resolve<AuthRepository>('AuthRepository').storeRefreshToken({
    id: tokenId,
    uid,
    tokenHash: tokenService.hashToken(refreshToken),
    revoked: false,
    expiresAt: new Date(Date.now() + Constant.REFRESH_TOKEN_MAX_AGE_SECONDS * 1000),
    createdAt: new Date(),
  });

  return { accessToken, refreshToken };
}
