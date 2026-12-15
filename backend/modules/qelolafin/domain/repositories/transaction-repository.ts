import Account from '@qelolafin/domain/entities/account.entity';
import Transaction from '@qelolafin/domain/entities/transaction.entity';
import TransactionModel from '@qelolafin/infrastructure/models/transaction.model';

export interface IInputFilter {
  startDate: Date;
  endDate: Date;
  ownerId: string;
  accountId?: string | null;
}

export interface IPaginationParams {
  limit?: number;
  cursor?: string | null;
}

export interface IRecentTransactionByAccount {
  account: Account;
  transactions: Array<TransactionModel>;
}

export interface ITransactions {
  data: Array<TransactionModel>;
  pagination: {
    limit: number;
    nextCursor: string | null;
    hasNextPage: boolean;
  };
}

interface TransactionRepository {
  getSummary(filter: IInputFilter): Promise<TransactionModel>;
  save(transaction: Transaction): Promise<void>;
  findRecentTransaction(ownerId: string): Promise<Array<IRecentTransactionByAccount>>;
  find(filter: IInputFilter, pagination: IPaginationParams): Promise<ITransactions>;
  findById(transactionId: string): Promise<TransactionModel | null>;
  update(transactionId: string, transaction: TransactionModel): Promise<void>;
  delete(transactionId: string): Promise<void>;
}

export default TransactionRepository;
