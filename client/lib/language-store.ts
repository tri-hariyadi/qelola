let currentLanguage = 'id';

export const languageStore = {
  get: () => currentLanguage,
  set: (lang: string) => {
    currentLanguage = lang;
  },
};
