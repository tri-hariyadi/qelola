import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import CreateTransactionUseCase from '@qelolafin/application/usecases/transaction/create-transaction-usecase';
import { createTransactionSchema } from '@qelolafin/presentation/validators/transaction.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createTransactionSchema().parse(await request.json());
  const transaction = await app.resolve<CreateTransactionUseCase>('CreateTransactionUseCase').execute(body);

  return AppResponse.success({
    data: { transaction },
  });
});
