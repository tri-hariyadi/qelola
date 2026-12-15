import { AccessTokenPayload } from '@application/port/token-service';
import { TLanguageKey } from '@lib/i18n';

export interface RequestContext {
  get locale(): TLanguageKey;
  get user(): AccessTokenPayload;
  get searchParams(): URLSearchParams;
  getParams(name: string): Promise<string>;
}
