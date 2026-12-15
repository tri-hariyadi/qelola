import Constant from '@constants/constant';
import { FirebaseAppError, ValidationError } from '@domain/errors/app-error';
import { Filter, firestore } from '@lib/firebase/admin';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import Account from '@qelolafin/domain/entities/account.entity';
import AccountRepository from '@qelolafin/domain/repositories/account-repository';

export interface IAccountDoc {
  name: string;
  balance: number;
  account_name: string | null;
  account_number: string | null;
  hex_color: string;
  userId: string;
}

class AccountRepositoryImpl implements AccountRepository {
  private readonly accountCollectionRef = firestore
    .collection(Constant.MINI_APPS_COLLECTION)
    .doc(Constant.MINI_APSS_DOC.QELOLAFIN.DOC)
    .collection(Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.ACCOUNT);

  async delete(accountId: string): Promise<void> {
    await this.accountCollectionRef.doc(accountId).delete();
  }

  async findAccountsByOwner(ownerId: string): Promise<Array<Account>> {
    const snapshot = await this.accountCollectionRef.where('userId', '==', ownerId).get();
    if (snapshot.empty) return [];

    return snapshot.docs.map((doc) => {
      const data = doc.data() as IAccountDoc;

      return Account.create({
        id: doc.id,
        name: data.name,
        balance: data.balance,
        account_name: data.account_name,
        account_number: data.account_number,
        hex_color: data.hex_color,
      });
    });
  }

  async findById(id: string): Promise<Account | null> {
    const doc = await this.accountCollectionRef.doc(id).get();
    if (!doc.exists) return null;

    const data = doc.data() as IAccountDoc;

    return Account.create({
      id: doc.id,
      name: data.name,
      balance: data.balance,
      account_name: data.account_name,
      account_number: data.account_number,
      hex_color: data.hex_color,
      userId: data.userId,
    });
  }

  async save(account: Account): Promise<void> {
    const acc = account.toSnapshot();

    try {
      await firestore.runTransaction(async (transaction) => {
        const query = this.accountCollectionRef
          .where(
            Filter.or(Filter.where('name', '==', acc.name), Filter.where('account_number', '==', acc.account_number)),
          )
          .limit(1);
        const snapshot = await transaction.get(query);

        if (!snapshot.empty) {
          throw new ValidationError({
            message: t('fin_account_exist'),
            data: AppData.createBtSheetProcessFailed({
              description: t('fin_account_exist'),
              button: { title: t('understand_btn_title'), action: 'dismiss' },
            }),
          });
        }

        const newDocRef = this.accountCollectionRef.doc();
        transaction.set(newDocRef, acc);
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }

      throw new FirebaseAppError({
        message: 'Failed save document',
        data: AppData.processFailedRefresh,
      });
    }
  }

  async update(accountId: string, account: Account): Promise<void> {
    await this.accountCollectionRef.doc(accountId).update({
      name: account.name,
      balance: account.balance,
      account_name: account.accountName,
      account_number: account.accountNumber,
      hex_color: account.hexColor,
    });
  }
}

export default AccountRepositoryImpl;
