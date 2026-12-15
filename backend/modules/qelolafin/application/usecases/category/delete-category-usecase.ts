import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import type CategoryRepository from '@qelolafin/domain/repositories/category-repository';

@injectable()
class DeleteCategoryUseCase {
  constructor(
    @inject('CategoryRepository')
    private readonly categoryRepository: CategoryRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    const id = await this.ctx.getParams('id');

    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new ValidationError({
        message: t('fin_category_name_not_exist'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_category_name_not_exist'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    await this.categoryRepository.delete(id);
  }
}

export default DeleteCategoryUseCase;
