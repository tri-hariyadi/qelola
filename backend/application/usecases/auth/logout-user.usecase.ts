import { inject, injectable } from 'tsyringe';

import type { TokenService } from '@application/port/token-service';
import type { AuthRepository } from '@domain/repositories/auth-repository';

@injectable()
class LogoutUserUseCase {
  constructor(
    @inject('AuthRepository')
    private readonly authRepository: AuthRepository,
    @inject('TokenService')
    private readonly tokenService: TokenService,
  ) {}

  async execute(refreshToken: string) {
    try {
      const payload = this.tokenService.verifyRefreshToken(refreshToken);
      await this.authRepository.revokeRefreshToken(payload.tokenId);
    } catch {}
  }
}

export default LogoutUserUseCase;
