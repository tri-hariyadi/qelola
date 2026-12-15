import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import GetCurrentTransactionUseCase from '@qelolafin/application/usecases/transaction/get-current-transaction-use-case';

export const GET = withAuth(async () => {
  const recent_transaction = await app.resolve<GetCurrentTransactionUseCase>('GetCurrentTransactionUseCase').execute();

  return AppResponse.success({
    data: { recent_transaction },
  });
});
