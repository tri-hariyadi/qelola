import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import type CategoryRepository from '@qelolafin/domain/repositories/category-repository';

@injectable()
class ListCategoryUseCase {
  constructor(
    @inject('CategoryRepository')
    private readonly categoryRepository: CategoryRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    return (await this.categoryRepository.findCategoriesByOwner(this.ctx.user.uid)).map((c) => c.toJSON());
  }
}

export default ListCategoryUseCase;
