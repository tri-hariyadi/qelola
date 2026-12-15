export type TransactionType = 'income' | 'expense' | 'transfer';

export interface TransactionProps {
  id: string;
  userId: string;
  accountId: string;
  categoryId: string;
  type: TransactionType;
  date: string;
  timeZone: string;
  amount: number;
  purpose: string | null;
  note: string | null;
  createdAt: string;
  updatedAt: string;
}

type NewTransactionProps = OptionalFields<
  TransactionProps,
  'id' | 'userId' | 'note' | 'purpose' | 'createdAt' | 'updatedAt'
>;

class Transaction {
  id: string;
  userId: string;
  accountId: string;
  categoryId: string;
  type: TransactionType;
  date: string;
  timeZone: string = 'Asia/Jakarta';
  amount: number;
  purpose: string | null = null;
  note: string | null = null;
  createdAt: string = new Date().toISOString();
  updatedAt: string = new Date().toISOString();

  constructor(props: TransactionProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.accountId = props.accountId;
    this.categoryId = props.categoryId;
    this.type = props.type;
    this.date = props.date;
    this.timeZone = props.timeZone;
    this.amount = props.amount;
    this.purpose = props.purpose;
    this.note = props.note;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  static create(props: NewTransactionProps): Transaction {
    return new Transaction({
      id: props.id ?? crypto.randomUUID(),
      userId: props.userId ?? '',
      accountId: props.accountId,
      categoryId: props.categoryId,
      type: props.type,
      date: props.date,
      timeZone: props.timeZone,
      amount: props.amount,
      purpose: props.purpose ?? null,
      note: props.note ?? null,
      createdAt: props.createdAt ?? new Date().toISOString(),
      updatedAt: props.updatedAt ?? new Date().toISOString(),
    });
  }

  public update(input: Partial<Omit<TransactionProps, 'id' | 'userId'>>) {
    if (input.accountId) {
      this.accountId = input.accountId;
    }
    if (input.categoryId) {
      this.categoryId = input.categoryId;
    }
    if (input.type) {
      this.type = input.type;
    }
    if (input.date) {
      this.date = input.date;
    }
    if (input.amount) {
      this.amount = input.amount;
    }
    if (input.purpose) {
      this.purpose = input.purpose;
    }
    if (input.note) {
      this.note = input.note;
    }
  }

  toSnapshot() {
    return {
      userId: this.userId,
      accountId: this.accountId,
      categoryId: this.categoryId,
      type: this.type,
      date: this.date,
      amount: this.amount,
      purpose: this.purpose,
      note: this.note,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  toJson(): OptionalFields<TransactionProps, 'userId' | 'id'> {
    return {
      id: this.id,
      accountId: this.accountId,
      categoryId: this.categoryId,
      type: this.type,
      date: this.date,
      timeZone: this.timeZone,
      amount: this.amount,
      purpose: this.purpose,
      note: this.note,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

export default Transaction;
