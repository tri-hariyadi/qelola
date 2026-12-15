import { inject, injectable } from 'tsyringe';

import { ILoginInput } from '@application/dto/auth-dto';
import type AuthProvider from '@application/port/auth-provider';
import User from '@domain/entities/user.entity';
import type { UserRepository } from '@domain/repositories/user-repository';

@injectable()
class LoginUserUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: UserRepository,
    @inject('AuthProvider')
    private readonly authProvider: AuthProvider,
  ) {}

  async execute(input: ILoginInput) {
    const identity = await this.authProvider.signInWithPassword(input);

    const existing = await this.userRepository.findByUid(identity.uid);
    if (existing) return existing;

    const user = User.create({
      uid: identity.uid,
      email: identity.email ?? '',
      fullName: identity.name || '',
    });

    await this.userRepository.save(user);
    return user;
  }
}

export default LoginUserUseCase;
