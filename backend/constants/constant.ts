class Constant {
  private static instanceofConstant: Constant;

  // RC success request
  static readonly RC_SUCCESS = '00';

  // RC request has limited
  static readonly RC_HIT_EXCEED = '06';

  // RC Unauthorized session end
  static readonly RC_SESSION_END = '05';

  //RC Validation error
  static readonly RC24 = '24';

  // RC general error
  static readonly RC12 = '12';

  static readonly RC_TIMEOUT = '10';

  static readonly RCFBR = 'FBR';

  static readonly RC_ABORTED = 'AB';

  static readonly RC_RETRY = 'RE';

  // static readonly REFRESH_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
  // static readonly ACCESS_TOKEN_MAX_AGE_SECONDS = 60 * 15;
  static readonly REFRESH_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
  static readonly ACCESS_TOKEN_MAX_AGE_SECONDS = 60 * 15;

  static readonly ACCESS_TOKEN_COOKIE = 'access_token';
  static readonly AUTH_COOKIE_NAMES = {
    ACCESS_TOKEN: Constant.ACCESS_TOKEN_COOKIE,
    REFRESH_TOKEN: 'refresh_token',
  };

  static readonly FIREBASE_COLLECTIONS = {
    USERS: 'users',
    REFRESH_TOKENS: 'refreshTokens',
  };

  static readonly MINI_APPS_COLLECTION = 'mini_apps';

  static readonly MINI_APSS_DOC = {
    QELOLAFIN: {
      DOC: 'qelolafin',
      COLLECTION: {
        CATEGORY: 'category',
        ACCOUNT: 'account',
        BUDGETING: 'budgeting',
        TRANSACTION: 'transaction',
        REVENUE_CYCLE: 'revenue_cycle',
      },
    },
  };

  public static get instance(): Constant {
    if (!Constant.instanceofConstant) {
      Constant.instanceofConstant = new Constant();
    }
    return Constant.instanceofConstant;
  }
}

export default Constant;
