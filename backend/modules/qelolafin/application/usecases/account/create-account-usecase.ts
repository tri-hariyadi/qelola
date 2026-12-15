import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { AccountInput } from '@qelolafin/application/dto/account.dto';
import Account from '@qelolafin/domain/entities/account.entity';
import type AccountRepository from '@qelolafin/domain/repositories/account-repository';

@injectable()
class CreateAccountUseCase {
  constructor(
    @inject('AccountRepository')
    private readonly accountRepo: AccountRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: AccountInput) {
    const account = Account.create({
      ...input,
      userId: this.ctx.user.uid,
    });

    await this.accountRepo.save(account);

    const accountJson = account.toJSON();
    delete accountJson.id;

    return accountJson;
  }
}

export default CreateAccountUseCase;
