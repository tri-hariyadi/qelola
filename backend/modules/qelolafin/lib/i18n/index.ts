import ACCOUNT_I18N_MAP from './account';
import CATEGORY_I18N_MAP from './category';
import TRANSACTION_I18N_MAP from './transaction';

const QELOLA_FIN_I18N_MAP = {
  ...CATEGORY_I18N_MAP,
  ...ACCOUNT_I18N_MAP,
  ...TRANSACTION_I18N_MAP,
};

export default QELOLA_FIN_I18N_MAP;
