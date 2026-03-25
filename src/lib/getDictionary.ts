import de from '@/messages/de';
import en from '@/messages/en';
import { Locale } from './i18n';

const dictionaries = {
  de,
  en,
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}