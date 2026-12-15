import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import GetSummaryUseCase from '@qelolafin/application/usecases/transaction/get-summary-usecase';
import { createTransactionFilter } from '@qelolafin/presentation/validators/transaction.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createTransactionFilter().parse(await request.json());
  const data = await app.resolve<GetSummaryUseCase>('GetSummaryUseCase').execute(body);

  return AppResponse.success({ data });
});
