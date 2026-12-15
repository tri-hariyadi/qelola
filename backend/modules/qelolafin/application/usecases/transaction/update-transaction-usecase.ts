import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import { UpdateTransactionInput } from '@qelolafin/application/dto/transaction.dto';
import type TransactionRepository from '@qelolafin/domain/repositories/transaction-repository';

@injectable()
class UpdateTransactionUseCase {
  constructor(
    @inject('TransactionRepository')
    private readonly transactionRepo: TransactionRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: UpdateTransactionInput) {
    const id = await this.ctx.getParams('id');
    const transaction = await this.transactionRepo.findById(id);

    if (!transaction) {
      throw new ValidationError({
        message: t('fin_trx_not_found'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_trx_not_found'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    if (transaction.userId !== this.ctx.user.uid) {
      throw new ValidationError({
        message: t('fin_trx_not_owner'),
        data: AppData.createBtSheetProcessFailed({
          description: t('fin_trx_not_owner'),
          button: { title: t('understand_btn_title'), action: 'dismiss' },
        }),
      });
    }

    transaction.update({
      accountId: input.accountId,
      categoryId: input.categoryId,
      type: input.type,
      date: input.date,
      amount: input.amount,
      purpose: input.purpose,
      note: input.note,
    });

    await this.transactionRepo.update(id, transaction);

    return transaction.toJson();
  }
}

export default UpdateTransactionUseCase;
