import { inject, injectable } from 'tsyringe';

import { RegisterInput } from '@application/dto/auth-dto';
import type AuthProvider from '@application/port/auth-provider';
import User from '@domain/entities/user.entity';
import { ValidationError } from '@domain/errors/app-error';
import type { UserRepository } from '@domain/repositories/user-repository';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';

@injectable()
class RegisterUserUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: UserRepository,
    @inject('AuthProvider')
    private readonly authProvider: AuthProvider,
  ) {}

  async execute(input: RegisterInput) {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new ValidationError({
        message: t('invalid_exist_account'),
        data: AppData.createBtSheetProcessFailed({
          title: t('failed_register_title'),
          description: t('invalid_exist_account'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    const identity = await this.authProvider.createUser({
      email: input.email,
      password: input.password,
      displayName: input.firstName + ' ' + input.lastName,
    });

    const user = User.create({
      uid: identity.uid,
      email: identity.email ?? input.email,
      fullName: input.firstName + ' ' + input.lastName,
    });

    await this.userRepository.save(user);
    return user;
  }
}

export default RegisterUserUseCase;
