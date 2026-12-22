import { CORE_LOCALES } from './localesCore';
import { EXTRA_LOCALES } from './localesExtra';
import type { LocaleId, TranslationDict } from './types';

export type { LocaleId, TranslationDict };

export const SUPPORTED_LOCALES: readonly LocaleId[] = [
  'en',
  'zh_CN',
  'zh_TW',
  'ca',
  'cs',
  'de',
  'es',
  'fr',
  'hu',
  'it',
  'ja',
  'ko',
  'lt',
  'nl',
  'pl',
  'pt_BR',
  'ru',
  'sv',
  'tr',
  'uk',
  'vi',
] as const;

export const LOCALES: Record<LocaleId, TranslationDict> = {
  ...CORE_LOCALES,
  ...EXTRA_LOCALES,
};

const BASE_LOCALE_MAP: Record<string, LocaleId> = {
  ca: 'ca',
  cs: 'cs',
  sk: 'cs',
  de: 'de',
  en: 'en',
  es: 'es',
  fr: 'fr',
  hu: 'hu',
  it: 'it',
  ja: 'ja',
  ko: 'ko',
  lt: 'lt',
  nl: 'nl',
  pl: 'pl',
  pt: 'pt_BR',
  ru: 'ru',
  sv: 'sv',
  tr: 'tr',
  uk: 'uk',
  vi: 'vi',
};

export function resolveLocale(raw?: string | null): LocaleId {
  let candidate = (raw ?? '').trim();
  if (!candidate && typeof navigator !== 'undefined' && navigator.language) {
    candidate = navigator.language.trim();
  }
  if (!candidate) return 'en';

  const norm = candidate.toLowerCase().replace(/-/g, '_');

  if (
    norm === 'zh_tw' ||
    norm === 'zh_hk' ||
    norm === 'zh_mo' ||
    norm === 'zh_hant' ||
    norm.startsWith('zh_hant_')
  ) {
    return 'zh_TW';
  }
  if (
    norm === 'zh_cn' ||
    norm === 'zh_sg' ||
    norm === 'zh_hans' ||
    norm.startsWith('zh_hans_') ||
    norm === 'zh'
  ) {
    return 'zh_CN';
  }
  if (norm === 'pt_br' || norm === 'pt') {
    return 'pt_BR';
  }

  const base = norm.split('_')[0];
  return BASE_LOCALE_MAP[base] ?? 'en';
}

export function toHtmlLang(locale: LocaleId): string {
  if (locale === 'zh_CN') return 'zh-CN';
  if (locale === 'zh_TW') return 'zh-TW';
  if (locale === 'pt_BR') return 'pt-BR';
  return locale;
}

export function t(
  locale: LocaleId,
  key: keyof TranslationDict,
  vars?: Record<string, string | number>
): string {
  const dict = LOCALES[locale] ?? LOCALES.en;
  let text = dict[key] ?? LOCALES.en[key] ?? '';
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
