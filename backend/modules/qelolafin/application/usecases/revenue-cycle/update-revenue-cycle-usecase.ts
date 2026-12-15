import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { UpdateRevenueCycleInput } from '@qelolafin/application/dto/revenue-cycle.dto';
import type RevenueCycleRepository from '@qelolafin/domain/repositories/revenue-cycle-repository';

@injectable()
class UpdateRevenueCycleUseCase {
  constructor(
    @inject('RevenueCycleRepository')
    private readonly revenueCycleRepository: RevenueCycleRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: UpdateRevenueCycleInput) {
    const revenueCycle = await this.revenueCycleRepository.find(this.ctx.user.uid);
    if (!revenueCycle) {
      throw new ValidationError({ message: 'not found' });
    }

    revenueCycle.update({
      type: input.type,
      date: input.date,
      startDate: input.startDate,
      endDate: input.endDate,
    });

    await this.revenueCycleRepository.update(input.id, revenueCycle);

    return revenueCycle.toJson();
  }
}

export default UpdateRevenueCycleUseCase;
