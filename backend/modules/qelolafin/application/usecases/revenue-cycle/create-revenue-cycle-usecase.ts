import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { RevenueCycleInput } from '@qelolafin/application/dto/revenue-cycle.dto';
import RevenueCycle from '@qelolafin/domain/entities/revenue-cycle.entity';
import type RevenueCycleRepository from '@qelolafin/domain/repositories/revenue-cycle-repository';

@injectable()
class CreateRevenueCycleUseCase {
  constructor(
    @inject('RevenueCycleRepository')
    private readonly revenueCycleRepository: RevenueCycleRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: RevenueCycleInput) {
    const revenue = RevenueCycle.create({
      ...input,
      userId: this.ctx.user.uid,
    });

    await this.revenueCycleRepository.save(revenue);

    const json = revenue.toJson();
    delete json.id;

    return json;
  }
}

export default CreateRevenueCycleUseCase;
