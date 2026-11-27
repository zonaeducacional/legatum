import portuguese from './pt-BR.json' with { type: 'json' };

const messages: Readonly<Record<string, string>> = portuguese;
const localeKey = 'legatum.language';
export type Locale = 'en' | 'pt-BR';

function availableLocale(value: string | null): Locale | undefined {
  return value === 'pt-BR' || value === 'en' ? value : undefined;
}

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const requested = availableLocale(new URL(window.location.href).searchParams.get('lang'));
  if (requested) return requested;
  try {
    const saved = availableLocale(window.localStorage.getItem(localeKey));
    if (saved) return saved;
  } catch {
    // Private browsing and restricted embeds may disable storage.
  }
  return /^pt(?:-|$)/i.test(window.navigator.language) ? 'pt-BR' : 'en';
}

export const locale = detectLocale();

export function changeLocale(next: Locale): void {
  const url = new URL(window.location.href);
  try {
    window.localStorage.setItem(localeKey, next);
    url.searchParams.delete('lang');
  } catch {
    url.searchParams.set('lang', next);
  }
  window.location.replace(url);
}

export function translate(source: string, ...values: string[]): string {
  const key = source.trim();
  const localized = locale === 'pt-BR' && Object.hasOwn(messages, key)
    ? source.replace(key, () => messages[key])
    : source;
  if (!values.length) return localized;
  return localized.replace(/\{(\d+)\}/g, (match: string, index: string) => values[Number(index)] ?? match);
}

export function translateNames<Key extends string>(names: Record<Key, string>): Record<Key, string> {
  return Object.fromEntries(
    Object.entries<string>(names).map(([key, name]) => [key, translate(name)]),
  ) as Record<Key, string>;
}
