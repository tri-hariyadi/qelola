import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import type TransactionRepository from '@qelolafin/domain/repositories/transaction-repository';

@injectable()
class GetCurrentTransactionUseCase {
  constructor(
    @inject('TransactionRepository')
    private readonly transactionRepo: TransactionRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute() {
    const recentTransactions = await this.transactionRepo.findRecentTransaction(this.ctx.user.uid);

    return recentTransactions.map((rt) => ({
      account: rt.account.toJSON(),
      transactions: rt.transactions.map((t) => t.toJson()),
    }));
  }
}

export default GetCurrentTransactionUseCase;
