import { TransactionType } from '@qelolafin/domain/entities/transaction.entity';

export interface TransactionInput {
  accountId: string;
  categoryId: string;
  type: TransactionType;
  date: string;
  amount: number;
  purpose?: string | null;
  note?: string | null;
}

export type UpdateTransactionInput = Partial<TransactionInput>;
