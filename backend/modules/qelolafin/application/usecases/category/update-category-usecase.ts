import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import { CategoryUpdateInput } from '@qelolafin/application/dto/category.dto';
import type CategoryRepository from '@qelolafin/domain/repositories/category-repository';

@injectable()
class UpdateCategoryUseCase {
  constructor(
    @inject('CategoryRepository')
    private readonly categoryRepository: CategoryRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: CategoryUpdateInput) {
    const category = await this.categoryRepository.findById(input.id);
    if (!category) {
      throw new ValidationError({
        message: t('fin_category_name_not_exist'),
        errors: {
          name: t('fin_category_name_not_exist'),
        },
      });
    }

    if (category.userId !== this.ctx.user.uid) {
      throw new ValidationError({
        message: t('fin_category_not_owner'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_category_not_owner'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    category.update({
      name: input.name,
      image_url: input.image_url,
      description: input.description ?? '',
      isGeneral: input.isGeneral ?? false,
    });

    await this.categoryRepository.update(input.id, category);

    return category;
  }
}

export default UpdateCategoryUseCase;
