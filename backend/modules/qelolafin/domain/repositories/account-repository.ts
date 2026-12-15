import Account from '@qelolafin/domain/entities/account.entity';

interface AccountRepository {
  save(account: Account): Promise<void>;
  findAccountsByOwner(ownerId: string): Promise<Array<Account>>;
  findById(id: string): Promise<Account | null>;
  update(accountId: string, account: Account): Promise<void>;
  delete(accountId: string): Promise<void>;
}

export default AccountRepository;
