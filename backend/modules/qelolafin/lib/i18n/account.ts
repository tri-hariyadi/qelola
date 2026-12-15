const ACCOUNT_I18N_MAP = {
  fin_account_id_empty: {
    id: 'Id rekening wajib diisi',
    en: 'Account id is required',
  },
  fin_account_name_empty: {
    id: 'Nama wajib diisi',
    en: 'Name is required',
  },
  fin_account_balance_empty: {
    id: 'Saldo rekening wajib diisi',
    en: 'Account balance must be funded',
  },
  fin_account_account_name_empty: {
    id: 'Nama akun rekening wajib diisi',
    en: 'Account name is required',
  },
  fin_account_account_number_empty: {
    id: 'Nomor akun rekening wajib diisi',
    en: 'Account number is required',
  },
  fin_account_hex_color_empty: {
    id: 'Tag color rekening wajib diisi',
    en: 'Account color tag is a required',
  },
  fin_account_exist: {
    id: 'Gagal membuat rekening. Pastikan nama rekening, nama pemilik dan nomor rekening belum terdaftar di sistem',
    en: "Failed to create the account. Ensure that the account name, owner's name, and account number are not already registered in the system",
  },
  fin_account_not_exist: {
    id: 'Gagal mengupdate rekening. Data rekening tidak ditemukan',
    en: 'Failed to update account. Account data not found',
  },
  fin_account_not_owner: {
    id: 'Gagal mengupdate rekening. Data rekening ini bukan data rekening milik kamu',
    en: 'Failed to update the account. This account data does not belong to you',
  },
  fin_account_delete_not_exist: {
    id: 'Gagal menghapus rekening. Data rekening tidak ditemukan',
    en: 'Failed to delete account. Account data not found',
  },
  fin_account_delete_not_owner: {
    id: 'Gagal menghapus rekening. Data rekening ini bukan data rekening milik kamu',
    en: 'Failed to delete the account. This account data does not belong to you',
  },
};

export default ACCOUNT_I18N_MAP;
