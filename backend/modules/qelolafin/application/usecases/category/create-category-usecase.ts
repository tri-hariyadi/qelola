import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import { CategoryInput } from '@qelolafin/application/dto/category.dto';
import Category from '@qelolafin/domain/entities/category.entity';
import type CategoryRepository from '@qelolafin/domain/repositories/category-repository';

@injectable()
class CreateCategoryUseCase {
  constructor(
    @inject('CategoryRepository')
    private readonly categoryRepository: CategoryRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: CategoryInput) {
    const totalCategory = (await this.categoryRepository.findCategoriesByOwner(this.ctx.user.uid)).filter(
      (c) => !c.isGeneral,
    ).length;

    if (totalCategory >= 5) {
      throw new ValidationError({
        message: t('fin_category_create_max_reached'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_category_create_max_reached'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    const category = Category.create({
      ...input,
      userId: this.ctx.user.uid,
      isGeneral: false,
      description: input.description ?? '',
    });

    await this.categoryRepository.save(category);

    const categoryJSON = category.toJSON();
    delete categoryJSON.id;
    return categoryJSON;
  }
}

export default CreateCategoryUseCase;
