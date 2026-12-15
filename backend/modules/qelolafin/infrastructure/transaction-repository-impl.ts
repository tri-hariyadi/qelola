import { Timestamp } from 'firebase-admin/firestore';

import Constant from '@constants/constant';
import { ValidationError } from '@domain/errors/app-error';
import withFirebaseTransaction from '@domain/errors/with-firebase-transaction';
import { FieldPath, Filter, firestore } from '@lib/firebase/admin';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import Account from '@qelolafin/domain/entities/account.entity';
import Transaction, { TransactionType } from '@qelolafin/domain/entities/transaction.entity';
import TransactionRepository, {
  IInputFilter,
  IPaginationParams,
  IRecentTransactionByAccount,
  ITransactions,
} from '@qelolafin/domain/repositories/transaction-repository';
import { IAccountDoc } from '@qelolafin/infrastructure/account-repository-impl';
import { CategoryDoc } from '@qelolafin/infrastructure/category-repository-impl';
import TransactionModel from '@qelolafin/infrastructure/models/transaction.model';

interface TransactionDoc {
  id: string;
  accountId: string;
  amount: number;
  categoryId: string;
  createdAt: Timestamp;
  date: Timestamp;
  note: string;
  purpose: string;
  type: TransactionType;
  userId: string;
}

const emptyTransactionJson = {
  id: '',
  userId: '',
  accountId: '',
  categoryId: '',
  type: '',
  date: '',
  amount: 0,
  purpose: '',
  note: '',
  createdAt: '',
};

class TransactionRepositoryImpl implements TransactionRepository {
  private readonly doc = firestore
    .collection(Constant.MINI_APPS_COLLECTION)
    .doc(Constant.MINI_APSS_DOC.QELOLAFIN.DOC);
  private readonly transactionCollectionRef = this.doc.collection(
    Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.TRANSACTION,
  );
  private readonly categoryCollectionRef = this.doc.collection(
    Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.CATEGORY,
  );
  private readonly accountCollectionRef = this.doc.collection(
    Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.ACCOUNT,
  );

  async getSummary(filter: IInputFilter): Promise<TransactionModel> {
    let query = this.transactionCollectionRef
      .where('userId', '==', filter.ownerId)
      .where(
        Filter.and(
          Filter.where('date', '>=', Timestamp.fromDate(filter.startDate)),
          Filter.where('date', '<=', Timestamp.fromDate(filter.endDate)),
        ),
      );
    let qAccounts = this.accountCollectionRef.where('userId', '==', filter.ownerId);
    let accountData: IAccountDoc | null = null;

    if (filter.accountId) {
      query = query.where('accountId', '==', filter.accountId);
      qAccounts = qAccounts.where(FieldPath.documentId(), '==', filter.accountId);
    }

    const account = await qAccounts.get();
    const remainingBalance = account.docs
      .map((doc) => doc.data() as Account)
      .reduce((acc, account) => acc + account.balance, 0);

    if (filter.accountId) {
      accountData = account.docs[0].data() as IAccountDoc;
    }

    const transactions = (await query.get()).docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Array<Transaction>;

    if (!transactions.length) {
      return TransactionModel.fromJson(emptyTransactionJson).copyWith({
        summary: {
          remainingBalance,
          income: 0,
          expense: 0,
        },
        account: accountData
          ? {
              name: accountData.name,
              account_number: accountData.account_number,
            }
          : null,
      });
    }

    const totalExpense = transactions.reduce((acc, transaction) => {
      if (transaction.type === 'expense') {
        return acc + transaction.amount;
      }
      return acc;
    }, 0);

    const totalIncome = transactions.reduce((acc, transaction) => {
      if (transaction.type === 'income' || transaction.type === 'transfer') {
        return acc + transaction.amount;
      }
      return acc;
    }, 0);

    return TransactionModel.fromJson(transactions[0]).copyWith({
      summary: {
        remainingBalance: remainingBalance,
        income: totalIncome,
        expense: totalExpense,
      },
      account: accountData
        ? {
            name: accountData.name,
            account_number: accountData.account_number,
          }
        : null,
    });
  }

  async findRecentTransaction(ownerId: string): Promise<Array<IRecentTransactionByAccount>> {
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
    const grouped = new Map<string, IRecentTransactionByAccount>();

    const accountDoc = await this.accountCollectionRef.where('userId', '==', ownerId).get();
    const accounts = accountDoc.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Array<IAccountDoc & { id: string }>;

    const query = this.transactionCollectionRef
      .where('userId', '==', ownerId)
      .where(
        Filter.or(
          Filter.where('date', '>=', Timestamp.fromDate(threeDaysAgo)),
          Filter.where('date', '<=', Timestamp.fromDate(now)),
        ),
      );

    for (const account of accounts) {
      const transactions = (
        await query.where('accountId', '==', account.id).orderBy('date', 'desc').get()
      ).docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Array<TransactionDoc>;

      if (!transactions.length) {
        grouped.set(account.id, {
          account: Account.create(account),
          transactions: [],
        });
        continue;
      }

      const categoryIds = [...new Set(transactions.map((t) => t.categoryId))];
      const categoryDocs = await firestore.getAll(
        ...categoryIds.map((c) => this.categoryCollectionRef.doc(c)),
      );

      grouped.set(account.id, {
        account: Account.create(account),
        transactions: transactions.map((t) => {
          const category = categoryDocs.find((c) => c.id === t.categoryId)?.data() as CategoryDoc;

          return TransactionModel.fromJson(t).copyWith({ category });
        }),
      });
    }

    return [...grouped.values()];
  }

  async find(filter: IInputFilter, pagination: IPaginationParams): Promise<ITransactions> {
    const limit = Math.min(pagination.limit ?? 20, 100);

    let query = this.transactionCollectionRef
      .where('userId', '==', filter.ownerId)
      .where(
        Filter.and(
          Filter.where('date', '>=', Timestamp.fromDate(filter.startDate)),
          Filter.where('date', '<=', Timestamp.fromDate(filter.endDate)),
        ),
      );

    if (filter.accountId) query = query.where('accountId', '==', filter.accountId);
    query = query.orderBy('date', 'desc').limit(limit + 1);

    if (pagination.cursor) {
      const cursorDoc = await this.transactionCollectionRef.doc(pagination.cursor).get();

      if (!cursorDoc.exists) {
        throw new ValidationError({
          message: 'Invalid pagination cursor',
          data: AppData.processFailedDismiss,
        });
      }

      query = query.startAfter(cursorDoc);
    }

    const snapshot = await query.get();
    const hasNextPage = snapshot.docs.length > limit;

    const transactionDocs = snapshot.docs.slice(0, limit);
    const transactions = transactionDocs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Array<TransactionDoc>;

    if (transactions.length === 0) {
      return {
        data: [],
        pagination: {
          limit,
          nextCursor: null,
          hasNextPage: false,
        },
      };
    }

    const categoryIds = [...new Set(transactions.map((t) => t.categoryId))];
    const categoryDocs = await firestore.getAll(
      ...categoryIds.map((c) => this.categoryCollectionRef.doc(c)),
    );

    const lastDoc = transactionDocs.at(-1);

    return {
      data: transactions.map((t) => {
        const category = categoryDocs.find((c) => c.id === t.categoryId)?.data() as CategoryDoc;
        return TransactionModel.fromJson(t).copyWith({
          category: {
            name: category.name,
            image_url: category.image_url,
          },
        });
      }),
      pagination: {
        limit,
        nextCursor: hasNextPage ? (lastDoc?.id ?? null) : null,
        hasNextPage,
      },
    };
  }

  async save(transaction: Transaction): Promise<void> {
    const transactionJson = { ...transaction.toSnapshot() };

    await withFirebaseTransaction(async (transaction) => {
      const qAccount = this.accountCollectionRef.doc(transactionJson.accountId);
      const qCategory = this.categoryCollectionRef.doc(transactionJson.categoryId);
      const snapshots = await transaction.getAll(qAccount, qCategory);

      if (!snapshots[0].exists) {
        throw new ValidationError({
          message: t('fin_trx_account_not_exist'),
          data: AppData.createBtSheetProcessFailed({
            description: t('fin_trx_account_not_exist'),
            button: { title: t('understand_btn_title'), action: 'dismiss' },
          }),
        });
      }

      if (!snapshots[1].exists) {
        throw new ValidationError({
          message: t('fin_trx_cat_not_exist'),
          data: AppData.createBtSheetProcessFailed({
            description: t('fin_trx_cat_not_exist'),
            button: { title: t('understand_btn_title'), action: 'dismiss' },
          }),
        });
      }

      const account = snapshots[0].data() as Account;
      if (account.balance < transactionJson.amount) {
        throw new ValidationError({
          message: t('fin_trx_insufficient_balance'),
          data: AppData.createBtSheetProcessFailed({
            description: t('fin_trx_insufficient_balance'),
            button: { title: t('understand_btn_title'), action: 'dismiss' },
          }),
        });
      }

      transaction.create(this.transactionCollectionRef.doc(), {
        ...transactionJson,
        date: Timestamp.fromDate(new Date(transactionJson.date)),
        createdAt: Timestamp.fromDate(new Date(transactionJson.createdAt)),
        updatedAt: Timestamp.fromDate(new Date(transactionJson.updatedAt)),
      });

      transaction.update(this.accountCollectionRef.doc(snapshots[0].id), {
        balance: account.balance - transactionJson.amount,
        updatedAt: new Date(),
      });
    });
  }

  async findById(transactionId: string): Promise<TransactionModel | null> {
    const snapshot = await this.transactionCollectionRef.doc(transactionId).get();
    if (!snapshot.exists) {
      return null;
    }

    const data = snapshot.data() as TransactionDoc;

    return TransactionModel.fromJson(data);
  }

  async update(transactionId: string, trxData: TransactionModel): Promise<void> {
    if (trxData.prevAmount !== trxData.amount) {
      return (await withFirebaseTransaction(async (transaction) => {
        const qAccount = this.accountCollectionRef.doc(trxData.accountId);

        const accountSnapshot = await qAccount.get();
        if (!accountSnapshot.exists) {
          throw new ValidationError({
            message: t('fin_trx_account_not_exist'),
            data: AppData.createBtSheetProcessFailed({
              description: t('fin_trx_account_not_exist'),
              button: { title: t('understand_btn_title'), action: 'dismiss' },
            }),
          });
        }

        const accountData = accountSnapshot.data() as IAccountDoc;

        transaction.update(qAccount, {
          balance: accountData.balance + trxData.prevAmount - trxData.amount,
        });

        transaction.update(this.transactionCollectionRef.doc(transactionId), {
          accountId: trxData.accountId,
          categoryId: trxData.categoryId,
          type: trxData.type,
          date: Timestamp.fromDate(new Date(trxData.date)),
          amount: trxData.amount,
          purpose: trxData.purpose,
          note: trxData.note,
          updatedAt: Timestamp.now(),
        });
      })) as Promise<void>;
    }

    await this.transactionCollectionRef.doc(transactionId).update({
      accountId: trxData.accountId,
      categoryId: trxData.categoryId,
      type: trxData.type,
      date: Timestamp.fromDate(new Date(trxData.date)),
      purpose: trxData.purpose,
      note: trxData.note,
      updatedAt: Timestamp.now(),
    });
  }

  async delete(transactionId: string): Promise<void> {
    await this.transactionCollectionRef.doc(transactionId).delete();
  }
}

export default TransactionRepositoryImpl;

// const now = new Date();
// const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
//
// const query = this.transactionCollectionRef
//   .where('userId', '==', ownerId)
//   .where(
//     Filter.or(
//       Filter.where('date', '>=', Timestamp.fromDate(threeDaysAgo)),
//       Filter.where('date', '<=', Timestamp.fromDate(now)),
//     ),
//   )
//   .orderBy('date', 'desc');
//
// const transactions = (await query.get()).docs.map((doc) => ({
//   id: doc.id,
//   ...doc.data(),
// })) as Array<TransactionDoc>;
//
// const accountIds = [...new Set(transactions.map((t) => t.accountId))];
// const categoryIds = [...new Set(transactions.map((t) => t.categoryId))];
//
// const [accountDocs, categoryDocs] = await Promise.all([
//   firestore.getAll(...accountIds.map((a) => this.accountCollectionRef.doc(a))),
//   firestore.getAll(...categoryIds.map((c) => this.categoryCollectionRef.doc(c))),
// ]);
//
// const grouped = new Map<
//   string,
//   {
//     account: Account;
//     transactions: Array<TransactionModel>;
//   }
// >();
//
// for (const transaction of transactions) {
//   const existing = grouped.get(transaction.accountId);
//   const account = accountDocs.find((a) => a.id === transaction.accountId)?.data() as IAccountDoc;
//   const category = categoryDocs.find((c) => c.id === transaction.categoryId)?.data() as CategoryDoc;
//
//   if (existing) {
//     existing.account = Account.create(account);
//     existing.transactions.push(TransactionModel.fromJson(transaction).copyWith({ category }));
//   } else {
//     grouped.set(transaction.accountId, {
//       account: Account.create(account),
//       transactions: [TransactionModel.fromJson(transaction).copyWith({ category })],
//     });
//   }
// }
//
// return [...grouped.values()];
