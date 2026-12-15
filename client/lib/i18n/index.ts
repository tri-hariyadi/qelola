import CLIENT_I18N_MAP from '@/client/lib/i18n/library';
import { languageStore } from '@/client/lib/language-store';
import { TLanguageKey } from '@lib/i18n';

export function t(key: keyof typeof CLIENT_I18N_MAP, interpolation?: ILooseObject): string {
  const language = languageStore.get();
  const translation = CLIENT_I18N_MAP[key]?.[language as TLanguageKey] || key;

  if (interpolation) {
    return translation.replace(/{([^}]+)}/g, (_, e) => interpolation[e] ?? `{${e}}`);
  }
  return translation;
}
