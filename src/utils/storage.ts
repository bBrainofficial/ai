const LANGUAGE_KEY = 'food-saas-language';

export const persistLanguage = (language: string): void => {
  localStorage.setItem(LANGUAGE_KEY, language);
};

export const loadLanguage = (): string | null => localStorage.getItem(LANGUAGE_KEY);
