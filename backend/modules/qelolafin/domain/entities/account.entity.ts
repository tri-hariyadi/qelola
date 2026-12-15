import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';

interface AccountProps {
  id: string;
  name: string;
  balance: number;
  account_name: string | null;
  account_number: string | null;
  hex_color: string;
  userId: string;
}

type NewAccountProps = OptionalFields<AccountProps, 'id' | 'userId' | 'account_name' | 'account_number'>;

class Account {
  constructor(private readonly props: AccountProps) {}

  static create(props: NewAccountProps): Account {
    if (!props.name) {
      throw new ValidationError({
        message: t('fin_account_name_empty'),
        errors: { name: t('fin_account_name_empty') },
      });
    }
    if (!props.balance) {
      throw new ValidationError({
        message: t('fin_account_balance_empty'),
        errors: { name: t('fin_account_balance_empty') },
      });
    }
    if (!props.account_name) {
      throw new ValidationError({
        message: t('fin_account_account_name_empty'),
        errors: { name: t('fin_account_account_name_empty') },
      });
    }
    if (!props.account_number) {
      throw new ValidationError({
        message: t('fin_account_account_number_empty'),
        errors: { name: t('fin_account_account_number_empty') },
      });
    }
    if (!props.hex_color) {
      throw new ValidationError({
        message: t('fin_account_hex_color_empty'),
        errors: { name: t('fin_account_hex_color_empty') },
      });
    }

    return new Account({
      id: props.id ?? crypto.randomUUID(),
      name: props.name.trim(),
      balance: props.balance,
      account_name: props.account_name ?? null,
      account_number: props.account_number ?? null,
      hex_color: props.hex_color,
      userId: props.userId ?? '',
    });
  }

  get id() {
    return this.props.id;
  }

  get name() {
    return this.props.name;
  }

  get balance() {
    return this.props.balance;
  }

  get accountName() {
    return this.props.account_name;
  }

  get accountNumber() {
    return this.props.account_number;
  }

  get hexColor() {
    return this.props.hex_color;
  }

  get userId() {
    return this.props.userId;
  }

  update(input: Partial<Omit<AccountProps, 'userId' | 'id'>>) {
    if (input.name) this.props.name = input.name.trim();
    if (input.balance) this.props.balance = input.balance;
    if (input.account_number) this.props.account_number = input.account_number;
    if (input.account_name) this.props.account_name = input.account_name;
    if (input.hex_color) this.props.hex_color = input.hex_color;
  }

  toSnapshot() {
    const snapshot: OptionalFields<AccountProps, 'id'> = {
      ...this.props,
    };
    delete snapshot.id;
    return snapshot;
  }

  toJSON(): OmitOptional<AccountProps, 'id', 'userId'> {
    return {
      id: this.props.id,
      name: this.props.name,
      balance: this.props.balance,
      account_name: this.props.account_name,
      account_number: this.props.account_number,
      hex_color: this.props.hex_color,
    };
  }
}

export default Account;
