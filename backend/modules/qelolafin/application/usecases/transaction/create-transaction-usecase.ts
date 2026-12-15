import { inject, injectable } from 'tsyringe';

import type { RequestContext } from '@application/port/request-context-interface';
import { TransactionInput } from '@qelolafin/application/dto/transaction.dto';
import Transaction from '@qelolafin/domain/entities/transaction.entity';
import type TransactionRepository from '@qelolafin/domain/repositories/transaction-repository';

@injectable()
class CreateTransactionUseCase {
  constructor(
    @inject('TransactionRepository')
    private readonly transactionRepo: TransactionRepository,
    @inject('RequestContext')
    private readonly ctx: RequestContext,
  ) {}

  async execute(input: TransactionInput) {
    const transaction = Transaction.create({
      ...input,
      userId: this.ctx.user.uid,
    });

    await this.transactionRepo.save(transaction);

    const json = transaction.toJson();
    delete json.id;

    return json;
  }
}

export default CreateTransactionUseCase;
