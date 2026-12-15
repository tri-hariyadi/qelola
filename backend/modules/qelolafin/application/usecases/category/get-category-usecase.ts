import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import type CategoryRepository from '@qelolafin/domain/repositories/category-repository';

@injectable()
class GetCategoryUseCase {
  constructor(
    @inject('CategoryRepository')
    private readonly categoryRepository: CategoryRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    return (await this.categoryRepository.findByName(this.ctx.searchParams.get('name') || ''))?.toJSON();
  }
}

export default GetCategoryUseCase;
