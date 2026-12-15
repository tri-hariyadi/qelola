import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import ListTransactionUseCase from '@qelolafin/application/usecases/transaction/list-transaction-usecase';
import { createTransactionFilter } from '@qelolafin/presentation/validators/transaction.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createTransactionFilter().parse(await request.json());
  const listTransaction = await app
    .resolve<ListTransactionUseCase>('ListTransactionUseCase')
    .execute(body);

  return AppResponse.success({
    data: { ...listTransaction },
  });
});
