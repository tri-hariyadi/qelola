import { NextRequest } from 'next/server';

import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import CreateCategoryUseCase from '@qelolafin/application/usecases/category/create-category-usecase';
import GetCategoryUseCase from '@qelolafin/application/usecases/category/get-category-usecase';
import ListCategoryUseCase from '@qelolafin/application/usecases/category/list-category-usecase';
import UpdateCategoryUseCase from '@qelolafin/application/usecases/category/update-category-usecase';
import { createCategorySchema, updateCategorySchema } from '@qelolafin/presentation/validators/category.schema';

export const POST = withAuth(async (request: NextRequest) => {
  const body = createCategorySchema().parse(await request.json());
  const category = await app.resolve<CreateCategoryUseCase>('CreateCategoryUseCase').execute(body);

  return AppResponse.success({
    data: { category },
  });
});

export const GET = withAuth(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);

  if (searchParams.get('name')) {
    const category = await app.resolve<GetCategoryUseCase>('GetCategoryUseCase').execute();

    return AppResponse.success({
      data: { category },
    });
  }

  const categories = await app.resolve<ListCategoryUseCase>('ListCategoryUseCase').execute();

  return AppResponse.success({
    data: { categories },
  });
});

export const PUT = withAuth(async (request: NextRequest) => {
  const body = updateCategorySchema().parse(await request.json());
  const category = await app.resolve<UpdateCategoryUseCase>('UpdateCategoryUseCase').execute(body);

  return AppResponse.success({
    data: { category },
  });
});
