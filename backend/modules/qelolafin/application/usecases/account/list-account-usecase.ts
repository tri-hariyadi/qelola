import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import type AccountRepository from '@qelolafin/domain/repositories/account-repository';

@injectable()
class ListAccountUseCase {
  constructor(
    @inject('AccountRepository')
    private readonly accountRepo: AccountRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    return (await this.accountRepo.findAccountsByOwner(this.ctx.user.uid)).map((a) => a.toJSON());
  }
}

export default ListAccountUseCase;
