import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import type AccountRepository from '@qelolafin/domain/repositories/account-repository';

@injectable()
class DeleteAccountUseCase {
  constructor(
    @inject('AccountRepository')
    private readonly accountRepo: AccountRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    const id = await this.ctx.getParams('id');

    const account = await this.accountRepo.findById(id);
    if (!account) {
      throw new ValidationError({
        message: t('fin_account_delete_not_exist'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_account_delete_not_exist'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    if (account.userId !== this.ctx.user.uid) {
      throw new ValidationError({
        message: t('fin_account_delete_not_owner'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_account_delete_not_owner'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    await this.accountRepo.delete(id);
  }
}

export default DeleteAccountUseCase;
