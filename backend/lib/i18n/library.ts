import QELOLA_FIN_I18N_MAP from '@qelolafin/lib/i18n';

const I18N_MAP = {
  ...QELOLA_FIN_I18N_MAP,
  firebase_invalid_token: {
    id: 'Token ID Firebase tidak valid atau kedaluwarsa',
    en: 'Invalid or expired Firebase ID token',
  },

  // ====================================================================================================================== I
  invalid_email: {
    id: 'Harus berupa alamat email yang valid',
    en: 'Must be a valid email address',
  },
  invalid_account: {
    id: 'Email atau Password tidak terdaftar',
    en: 'Email or Password is invalid',
  },
  invalid_exist_account: {
    id: 'Akun dengan email ini sudah terdaftar dalam sistem',
    en: 'An account with this email is already registered in the system',
  },
  invalid_unexist_account: {
    id: 'Akun tidak terdaftar dalam sistem',
    en: 'The account is not registered in the system.',
  },
  invalid_access_token: {
    id: 'Akses token tidak valid atau kedaluwarsa',
    en: 'Invalid or expired access token',
  },
  invalid_refresh_token: {
    id: 'Refresh token tidak valid atau kedaluwarsa',
    en: 'Invalid or expired refresh token',
  },

  // ====================================================================================================================== P
  pass_min_length: {
    id: 'Kata sandi harus terdiri dari minimal 8 karakter',
    en: 'Password must be at least 8 characters',
  },

  // ====================================================================================================================== R
  required_first_name: {
    id: 'Nama depan wajib diisi',
    en: 'First name is required',
  },

  // ====================================================================================================================== General Error
  failed_process_title: {
    id: 'Terjadi Kesalahan',
    en: 'Oops, Something went wrong',
  },
  failed_process_desc: {
    id: 'Kami mengalami kendala saat memuat data. Silakan coba lagi untuk lanjutkan prosesmu',
    en: 'We encountered an issue while loading the data. Please try again to continue the process',
  },
  coming_soon_title: {
    id: 'Mohon Maaf',
    en: 'Sorry',
  },
  coming_soon_desc: {
    id: String.raw`Fitur ini akan segera hadir di {app}.\nTerimakasih atas pengertiannya`,
    en: String.raw`This feature is coming soon to {app}.\nThank you for your understanding`,
  },
  failed_server_maintenance_title: {
    id: 'Mohon maaf, kami belum bisa memproses transaksimu',
    en: 'Sorry, we are unable to process your transaction.',
  },
  failed_server_maintenance_desc: {
    id: String.raw`Jangan khawatir! Mohon tunggu beberapa saat \nuntuk dapat menikmati kembali transaksi di aplikasi {app}`,
    en: "Don't worry! Please wait a moment to resume transactions on the {app} app",
  },
  failed_api_limit_title: {
    id: 'Transaksi Mencapai Limit',
    en: 'Transaction Reaches Limit',
  },
  failed_api_limit_desc: {
    id: 'Jumlah transaksimu mencapai limit. Silakan coba lagi nanti, ya',
    en: "You've reached your transaction limit. Please try again later",
  },
  unhandled_error_title: {
    id: 'Ganguan Internal Sistem',
    en: 'Internal System Error',
  },
  unhandled_error_desc: {
    id: 'Maaf, sedang terjadi gangguan internal pada sistem kami. Silakan coba lagi nanti, ya',
    en: 'We are sorry, a technical issue has occurred within our system. Please try again later',
  },
  failed_register_title: {
    id: 'Gagal Membuat Akun',
    en: 'Failed Sign Up',
  },

  failed_btn_title: {
    id: 'Coba Lagi',
    en: 'Try Again',
  },
  understand_btn_title: {
    id: 'Mengerti',
    en: 'Understand',
  },
};

export default I18N_MAP;
