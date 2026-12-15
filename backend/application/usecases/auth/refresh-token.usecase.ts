import { inject, injectable } from 'tsyringe';

import type { TokenService } from '@application//port/token-service';
import { UnauthorizedError } from '@domain/errors/app-error';
import type { AuthRepository } from '@domain/repositories/auth-repository';
import type { UserRepository } from '@domain/repositories/user-repository';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';

@injectable()
class RefreshTokenUseCase {
  constructor(
    @inject('AuthRepository')
    private readonly authRepository: AuthRepository,
    @inject('UserRepository')
    private readonly userRepository: UserRepository,
    @inject('TokenService')
    private readonly tokenService: TokenService,
  ) {}

  private createUnauthorizedError() {
    return new UnauthorizedError({
      message: t('invalid_refresh_token'),
      data: AppData.createBtSheetProcessFailed({
        description: t('invalid_refresh_token'),
        button: { title: t('understand_btn_title'), action: 'dismiss' },
      }),
    });
  }

  async execute(refreshToken: string) {
    const payload = this.tokenService.verifyRefreshToken(refreshToken);
    const stored = await this.authRepository.findRefreshToken(payload.tokenId);

    if (stored?.uid !== payload.uid) {
      throw this.createUnauthorizedError();
    }

    if (stored.expiresAt.getTime() < Date.now()) {
      throw this.createUnauthorizedError();
    }

    const tokenHash = this.tokenService.hashToken(refreshToken);
    if (tokenHash !== stored.tokenHash) {
      throw this.createUnauthorizedError();
    }

    const user = await this.userRepository.findByUid(payload.uid);
    if (!user) {
      throw new UnauthorizedError({
        message: t('invalid_unexist_account'),
        data: AppData.createBtSheetProcessFailed({
          description: t('invalid_unexist_account'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    await this.authRepository.revokeRefreshToken(payload.tokenId);

    const newTokenId = crypto.randomUUID();
    const accessToken = this.tokenService.signAccessToken({ uid: user.uid, email: user.email });
    const newRefreshToken = this.tokenService.signRefreshToken({ uid: user.uid, tokenId: newTokenId });

    await this.authRepository.storeRefreshToken({
      id: newTokenId,
      uid: user.uid,
      tokenHash: this.tokenService.hashToken(newRefreshToken),
      revoked: false,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      createdAt: new Date(),
    });

    return { accessToken, refreshToken: newRefreshToken };
  }
}

export default RefreshTokenUseCase;
