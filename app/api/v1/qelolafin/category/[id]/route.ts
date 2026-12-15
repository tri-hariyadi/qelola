import AppResponse from '@presentation/http/response';
import { withAuth } from '@presentation/middleware/auth';
import app from '@qelolafin/app';
import DeleteCategoryUseCase from '@qelolafin/application/usecases/category/delete-category-usecase';

export const DELETE = withAuth(async () => {
  await app.resolve<DeleteCategoryUseCase>('DeleteCategoryUseCase').execute();

  return AppResponse.success({
    message: 'Success delete category',
    data: null,
  });
});
