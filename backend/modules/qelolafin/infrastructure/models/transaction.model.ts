import { getLanguageFromRequest } from '@infra/request-context/request-context';
import Utility from '@lib/utility';
import Transaction, { TransactionProps } from '@qelolafin/domain/entities/transaction.entity';

interface IAccount {
  // id: string;
  name: string;
  account_number: string | null;
}

interface ICategory {
  // id: string;
  name: string;
  image_url: string;
}

interface ISummary {
  remainingBalance: number | null;
  income: number | null;
  expense: number | null;
}

interface TransactionModelProps extends TransactionProps {
  account?: IAccount | null;
  category?: ICategory | null;
  summary?: ISummary | null;
  prevAmount?: number;
  formatedAmount: string;
}

class TransactionModel extends Transaction {
  readonly account: IAccount | null;
  readonly category: ICategory | null;
  readonly summary: ISummary | null;
  readonly prevAmount: number;
  readonly formatedAmount: string;

  constructor(private readonly props: TransactionModelProps) {
    super({
      id: props.id,
      userId: props.userId,
      accountId: props.accountId,
      categoryId: props.categoryId,
      type: props.type,
      date: props.date,
      timeZone: props.timeZone,
      amount: props.amount,
      purpose: props.purpose,
      note: props.note,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    });

    this.account = props.account ?? null;
    this.category = props.category ?? null;
    this.prevAmount = props.amount;
    this.summary = props.summary ?? null;
    this.formatedAmount = Utility.currencyMask({ nominal: props.amount }) ?? null;
  }

  static fromJson(map: Record<string, Any>) {
    return new TransactionModel({
      id: map['id'],
      userId: map['userId'],
      accountId: map['accountId'],
      categoryId: map['categoryId'],
      type: map['type'],
      date: Utility.formatDate({
        isoString: map['date']?.toDate?.().toISOString?.(),
        timezone: map['timeZone'],
        locale: getLanguageFromRequest(),
      }),
      timeZone: map['timeZone'],
      amount: map['amount'],
      formatedAmount: Utility.currencyMask({ nominal: map['amount'] }),
      purpose: map['purpose'],
      note: map['note'],
      createdAt: Utility.formatDate({
        isoString: map['createdAt']?.toDate?.().toISOString?.(),
        timezone: map['timeZone'],
        locale: getLanguageFromRequest(),
      }),
      updatedAt: Utility.formatDate({
        isoString: map['updatedAt']?.toDate?.().toISOString?.(),
        timezone: map['timeZone'],
        locale: getLanguageFromRequest(),
      }),
    });
  }

  copyWith({
    id,
    userId,
    accountId,
    categoryId,
    type,
    date,
    timeZone,
    amount,
    formatedAmount,
    purpose,
    note,
    createdAt,
    updatedAt,
    account,
    category,
    summary,
  }: Partial<TransactionModelProps>) {
    return new TransactionModel({
      id: id ?? this.props.id,
      userId: userId ?? this.props.userId,
      accountId: accountId ?? this.props.accountId,
      categoryId: categoryId ?? this.props.categoryId,
      type: type ?? this.props.type,
      date: date ?? this.props.date,
      timeZone: timeZone ?? this.props.timeZone,
      amount: amount ?? this.props.amount,
      formatedAmount: formatedAmount ?? Utility.currencyMask({ nominal: this.props.amount }),
      purpose: purpose ?? this.props.purpose,
      note: note ?? this.props.note,
      account: account ?? this.account,
      category: category ?? this.category,
      summary: summary ?? this.summary,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    });
  }

  override toJson() {
    const baseJson = super.toJson() as Partial<ReturnType<Transaction['toJson']>>;
    delete baseJson.userId;
    console.log('baseJson', baseJson);

    return {
      ...baseJson,
      account: this.account,
      category: this.category,
      summary: this.summary,
      formatedAmount: this.formatedAmount,
    } as TransactionModelProps;
  }
}

export default TransactionModel;
