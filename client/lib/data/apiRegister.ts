const apiRegister = {
  register: 'auth/register',
  login: 'auth/login',
  logout: 'auth/logout',
  refresh: 'auth/refresh',

  // ======================== Qelola Financial ========================
  qelolafin_category: 'qelolafin/category',
  qelolafin_account: 'qelolafin/account',
  qelolafin_transaction: 'qelolafin/transaction',
  qelolafin_revinue_cycle: 'qelolafin/revenue-cycle',
};

export type ApiNameKey = keyof typeof apiRegister;

export default apiRegister;
