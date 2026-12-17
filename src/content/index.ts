import type { Locale } from '@/config/site';
import { en } from './en';
import { ne } from './ne';

export function getContent(locale: Locale) {
  return locale === 'ne' ? ne : en;
}
