import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import Utility from '@lib/utility';
import type TransactionRepository from '@qelolafin/domain/repositories/transaction-repository';

interface IInputFilter {
  startDate?: string;
  endDate?: string;
  accountId?: string | null;
}

@injectable()
class ListTransactionUseCase {
  constructor(
    @inject('TransactionRepository')
    private readonly transactionRepo: TransactionRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(filter: IInputFilter) {
    const { startDate, endDate } = Utility.resolveDateFilter(filter.startDate, filter.endDate);

    const listTransaction = await this.transactionRepo.find(
      {
        startDate,
        endDate,
        accountId: filter.accountId,
        ownerId: this.ctx.user.uid,
      },
      {
        limit: Number.parseInt(this.ctx.searchParams.get('limit') ?? '20', 10),
        cursor: this.ctx.searchParams.get('cursor'),
      },
    );

    return {
      transactions: listTransaction.data.map((data) => {
        const transaction = data.toJson();
        delete transaction.summary;

        return transaction;
      }),
      pagination: listTransaction.pagination,
    };
  }
}

export default ListTransactionUseCase;
