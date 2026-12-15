import { getLanguageFromRequest } from '@infra/request-context/request-context';

import I18N_MAP from './library';

export const I18N_CODE_MAP = {
  en: 'en',
  id: 'id',
};

export type TLanguageKey = keyof typeof I18N_CODE_MAP;

// class I18n {
//   public t(key: keyof typeof I18N_MAP, interpolation?: ILooseObject) {
//     const language = getLocaleFromRequest();
//     const translation = I18N_MAP[key]?.[language as TLanguageKey] || key;
//
//     if (interpolation) return translation.replace(/{([^}]+)}/g, (_, e) => interpolation[e] ?? `{${e}}`);
//     return translation;
//   }
// }

export function t(key: keyof typeof I18N_MAP, interpolation?: ILooseObject): string {
  const language = getLanguageFromRequest();
  const translation = I18N_MAP[key]?.[language as TLanguageKey] || key;

  if (interpolation) {
    return translation.replace(/{([^}]+)}/g, (_, e) => interpolation[e] ?? `{${e}}`);
  }
  return translation;
}
