import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import DeleteAccountUseCase from '@qelolafin/application/usecases/account/delete-account-usecase';

export const DELETE = withAuth(async () => {
  await app.resolve<DeleteAccountUseCase>('DeleteAccountUseCase').execute();

  return AppResponse.success({
    message: 'Success delete account',
    data: null,
  });
});
