import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import type RevenueCycleRepository from '@qelolafin/domain/repositories/revenue-cycle-repository';

@injectable()
class GetRevenueCycleUseCase {
  constructor(
    @inject('RevenueCycleRepository')
    private readonly revenueCycleRepository: RevenueCycleRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    const revenueCycle = await this.revenueCycleRepository.find(this.ctx.user.uid);

    return revenueCycle?.toJson();
  }
}

export default GetRevenueCycleUseCase;
