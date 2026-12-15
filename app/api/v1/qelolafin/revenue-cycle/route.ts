import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import CreateRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/create-revenue-cycle-usecase';
import GetRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/get-revenue-cycle-usecase';
import UpdateRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/update-revenue-cycle-usecase';
import {
  createRevenueCycleSchema,
  updateRevenueCycleSchema,
} from '@qelolafin/presentation/validators/revenue-cycle.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createRevenueCycleSchema().parse(await request.json());
  const revenue_cycle = await app.resolve<CreateRevenueCycleUseCase>('CreateRevenueCycleUseCase').execute(body);

  return AppResponse.success({
    data: { revenue_cycle },
  });
});

export const GET = withAuth(async () => {
  const revenue_cycle = await app.resolve<GetRevenueCycleUseCase>('GetRevenueCycleUseCase').execute();

  return AppResponse.success({
    data: { revenue_cycle },
  });
});

export const PUT = withAuth(async (request: NextRequest) => {
  const body = updateRevenueCycleSchema().parse(await request.json());
  const revenue_cycle = await app.resolve<UpdateRevenueCycleUseCase>('UpdateRevenueCycleUseCase').execute(body);

  return AppResponse.success({
    data: { revenue_cycle },
  });
});
