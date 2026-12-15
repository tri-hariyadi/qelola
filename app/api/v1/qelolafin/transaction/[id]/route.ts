import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import DeleteTransactionUseCase from '@qelolafin/application/usecases/transaction/delete-transaction-usecase';
import UpdateTransactionUseCase from '@qelolafin/application/usecases/transaction/update-transaction-usecase';
import { updateTransactionSchema } from '@qelolafin/presentation/validators/transaction.schema';

export const DELETE = withAuth(async () => {
  await app.resolve<DeleteTransactionUseCase>('DeleteTransactionUseCase').execute();

  return AppResponse.success({
    message: 'Success delete transaction',
    data: null,
  });
});

export const PUT = withAuth(async (request: NextRequest) => {
  const body = updateTransactionSchema().parse(await request.json());
  const transaction = await app.resolve<UpdateTransactionUseCase>('UpdateTransactionUseCase').execute(body);

  return AppResponse.success({ data: { transaction } });
});
