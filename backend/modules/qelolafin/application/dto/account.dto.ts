export interface AccountInput {
  name: string;
  balance: number;
  account_name: string | null;
  account_number: string | null;
  hex_color: string;
}

export interface UpdateAccountInput extends Partial<AccountInput> {
  id: string;
}
