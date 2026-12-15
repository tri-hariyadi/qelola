import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import CreateAccountUseCase from '@qelolafin/application/usecases/account/create-account-usecase';
import ListAccountUseCase from '@qelolafin/application/usecases/account/list-account-usecase';
import UpdateAccountUseCase from '@qelolafin/application/usecases/account/update-account-usecase';
import { createAccountSchema, updateAccountSchema } from '@qelolafin/presentation/validators/acoount.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createAccountSchema().parse(await request.json());
  const account = await app.resolve<CreateAccountUseCase>('CreateAccountUseCase').execute(body);

  return AppResponse.success({
    data: { account },
  });
});

export const GET = withAuth(async () => {
  const accounts = await app.resolve<ListAccountUseCase>('ListAccountUseCase').execute();

  return AppResponse.success({
    data: { accounts },
  });
});

export const PUT = withAuth(async (request: NextRequest) => {
  const body = updateAccountSchema().parse(await request.json());
  const account = await app.resolve<UpdateAccountUseCase>('UpdateAccountUseCase').execute(body);

  return AppResponse.success({
    data: { account },
  });
});
