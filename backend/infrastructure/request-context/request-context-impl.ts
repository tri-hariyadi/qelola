import { AccessTokenPayload } from '@/src/application/port/token-service';
import { RequestContext } from '@application/port/request-context-interface';
import { TLanguageKey } from '@lib/i18n';
import { getAuthUser } from '@presentation/http/auth-context';

import { getRequestContext } from './request-context';

class RequestContextImpl implements RequestContext {
  private readonly request = getRequestContext().request;

  get user(): AccessTokenPayload {
    return getAuthUser(this.request);
  }

  get searchParams(): URLSearchParams {
    const { searchParams } = new URL(this.request.url);
    return searchParams;
  }

  async getParams(name: string): Promise<string> {
    const params = await getRequestContext().routeCtx.params;
    return params[name];
  }

  get locale(): TLanguageKey {
    const locale = this.request.headers.get('accept-language');

    if (locale === 'id' || locale === 'en') {
      return locale;
    }

    return 'id';
  }
}

export default RequestContextImpl;
