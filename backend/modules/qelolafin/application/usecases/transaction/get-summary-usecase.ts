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
class GetSummaryUseCase {
  constructor(
    @inject('TransactionRepository')
    private readonly transactionRepo: TransactionRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(filter: IInputFilter) {
    const { startDate, endDate } = Utility.resolveDateFilter(filter.startDate, filter.endDate);

    const { account, summary } = (
      await this.transactionRepo.getSummary({
        startDate,
        endDate,
        accountId: filter.accountId,
        ownerId: this.ctx.user.uid,
      })
    ).toJson();

    if (filter.accountId) {
      return { account, summary };
    }

    return { summary };
  }
}

export default GetSummaryUseCase;
