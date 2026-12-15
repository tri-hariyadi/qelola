import 'reflect-metadata';

import { container } from 'tsyringe';

import LoginUserUseCase from '@application/usecases/auth/login-user.usecase';
import LogoutUserUseCase from '@application/usecases/auth/logout-user.usecase';
import RefreshTokenUseCase from '@application/usecases/auth/refresh-token.usecase';
import RegisterUserUseCase from '@application/usecases/auth/register-user.usecase';
import AuthProviderImpl from '@infra/auth-provider-impl';
import AuthRepositoryImpl from '@infra/auth-repository-impl';
import RequestContextImpl from '@infra/request-context/request-context-impl';
import TokenServiceImpl from '@infra/token-service-impl';
import UserRepositoryImpl from '@infra/user-repository-impl';

/**
 * ==================== Provider
 */
container.register('RequestContext', { useClass: RequestContextImpl });
container.register('AuthProvider', { useClass: AuthProviderImpl });
container.register('TokenService', { useClass: TokenServiceImpl });

/**
 * ==================== Repository
 */
container.register('AuthRepository', { useClass: AuthRepositoryImpl });
container.register('UserRepository', { useClass: UserRepositoryImpl });

/**
 * ==================== UseCases
 */
container.register('RegisterUserUseCase', { useClass: RegisterUserUseCase });
container.register('LoginUserUseCase', { useClass: LoginUserUseCase });
container.register('LogoutUserUseCase', { useClass: LogoutUserUseCase });
container.register('RefreshTokenUseCase', { useClass: RefreshTokenUseCase });

export default container;
