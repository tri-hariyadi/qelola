import container from '@app/container';
import CreateAccountUseCase from '@qelolafin/application/usecases/account/create-account-usecase';
import DeleteAccountUseCase from '@qelolafin/application/usecases/account/delete-account-usecase';
import ListAccountUseCase from '@qelolafin/application/usecases/account/list-account-usecase';
import UpdateAccountUseCase from '@qelolafin/application/usecases/account/update-account-usecase';
import CreateCategoryUseCase from '@qelolafin/application/usecases/category/create-category-usecase';
import DeleteCategoryUseCase from '@qelolafin/application/usecases/category/delete-category-usecase';
import GetCategoryUseCase from '@qelolafin/application/usecases/category/get-category-usecase';
import ListCategoryUseCase from '@qelolafin/application/usecases/category/list-category-usecase';
import UpdateCategoryUseCase from '@qelolafin/application/usecases/category/update-category-usecase';
import CreateRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/create-revenue-cycle-usecase';
import GetRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/get-revenue-cycle-usecase';
import UpdateRevenueCycleUseCase from '@qelolafin/application/usecases/revenue-cycle/update-revenue-cycle-usecase';
import CreateTransactionUseCase from '@qelolafin/application/usecases/transaction/create-transaction-usecase';
import DeleteTransactionUseCase from '@qelolafin/application/usecases/transaction/delete-transaction-usecase';
import GetCurrentTransactionUseCase from '@qelolafin/application/usecases/transaction/get-current-transaction-use-case';
import GetSummaryUseCase from '@qelolafin/application/usecases/transaction/get-summary-usecase';
import ListTransactionUseCase from '@qelolafin/application/usecases/transaction/list-transaction-usecase';
import UpdateTransactionUseCase from '@qelolafin/application/usecases/transaction/update-transaction-usecase';
import AccountRepositoryImpl from '@qelolafin/infrastructure/account-repository-impl';
import CategoryRepositoryImpl from '@qelolafin/infrastructure/category-repository-impl';
import RevenueCycleRepositoryImpl from '@qelolafin/infrastructure/revenue-cycle-repository-impl';
import TransactionRepositoryImpl from '@qelolafin/infrastructure/transaction-repository-impl';

/**
 * ========================= Repository =========================
 */
container.register('CategoryRepository', { useClass: CategoryRepositoryImpl });
container.register('AccountRepository', { useClass: AccountRepositoryImpl });
container.register('TransactionRepository', { useClass: TransactionRepositoryImpl });
container.register('RevenueCycleRepository', { useClass: RevenueCycleRepositoryImpl });

/**
 * ========================= Category UseCase =========================
 */
container.register('CreateCategoryUseCase', { useClass: CreateCategoryUseCase });
container.register('GetCategoryUseCase', { useClass: GetCategoryUseCase });
container.register('ListCategoryUseCase', { useClass: ListCategoryUseCase });
container.register('UpdateCategoryUseCase', { useClass: UpdateCategoryUseCase });
container.register('DeleteCategoryUseCase', { useClass: DeleteCategoryUseCase });

/**
 * ========================= Account UseCase =========================
 */
container.register('CreateAccountUseCase', { useClass: CreateAccountUseCase });
container.register('ListAccountUseCase', { useClass: ListAccountUseCase });
container.register('UpdateAccountUseCase', { useClass: UpdateAccountUseCase });
container.register('DeleteAccountUseCase', { useClass: DeleteAccountUseCase });

/**
 * ========================= Transaction UseCase =========================
 */
container.register('CreateTransactionUseCase', { useClass: CreateTransactionUseCase });
container.register('GetSummaryUseCase', { useClass: GetSummaryUseCase });
container.register('GetCurrentTransactionUseCase', { useClass: GetCurrentTransactionUseCase });
container.register('ListTransactionUseCase', { useClass: ListTransactionUseCase });
container.register('UpdateTransactionUseCase', { useClass: UpdateTransactionUseCase });
container.register('DeleteTransactionUseCase', { useClass: DeleteTransactionUseCase });

/**
 * ========================= Revenue Cycle UseCase =========================
 */
container.register('CreateRevenueCycleUseCase', { useClass: CreateRevenueCycleUseCase });
container.register('GetRevenueCycleUseCase', { useClass: GetRevenueCycleUseCase });
container.register('UpdateRevenueCycleUseCase', { useClass: UpdateRevenueCycleUseCase });

const app = container;

export default app;
