import type { LanguageType } from '../types';

export interface LanguageInfo {
  code: LanguageType;
  name: string;
  nativeName: string;
}

export const LANGUAGES: Partial<Record<LanguageType, LanguageInfo>> = {
  en: { code: 'en', name: 'English', nativeName: 'English' },
  ceb: { code: 'ceb', name: 'Cebuano / Bisaya', nativeName: 'Bisaya (Cebuano)' },
  fil: { code: 'fil', name: 'Filipino', nativeName: 'Filipino / Tagalog' },
};

export const DEFAULT_LANGUAGE: LanguageType = 'en';
