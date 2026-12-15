import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import { UpdateAccountInput } from '@qelolafin/application/dto/account.dto';
import type AccountRepository from '@qelolafin/domain/repositories/account-repository';

@injectable()
class UpdateAccountUseCase {
  constructor(
    @inject('AccountRepository')
    private readonly accountRepo: AccountRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: UpdateAccountInput) {
    const account = await this.accountRepo.findById(input.id);
    if (!account) {
      throw new ValidationError({
        message: t('fin_account_not_exist'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_account_not_exist'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    if (account.userId !== this.ctx.user.uid) {
      throw new ValidationError({
        message: t('fin_account_not_owner'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_account_not_owner'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    account.update(input);
    await this.accountRepo.update(input.id, account);

    return account;
  }
}

export default UpdateAccountUseCase;
