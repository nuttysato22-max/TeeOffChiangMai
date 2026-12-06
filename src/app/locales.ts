export const languages = { en: 'English', ko: '한국어', ja: '日本語', de: 'Deutsch' } as const;
export type Language = keyof typeof languages;

export const locales = Object.keys(languages) as Language[];
export const siteOrigin = 'https://www.teeoffchiangmai.com';
export const sitePaths = ['/', '/golf-tours', '/golf-holidays', '/why-choose-us', '/faq'] as const;
export type SitePath = (typeof sitePaths)[number];

export const isLocale = (value: string): value is Language => Object.hasOwn(languages, value);

export const localizedPath = (path: string, locale: Language) =>
    locale === 'en' ? path : `/${locale}${path === '/' ? '' : path}`;

export const unlocalizedPath = (path: string) => path.replace(/^\/(en|ko|ja|de)(?=\/|$)/, '') || '/';

export const languageAlternates = (path: SitePath) => ({
    ...Object.fromEntries(locales.map((locale) => [locale, `${siteOrigin}${localizedPath(path, locale)}`])),
    'x-default': `${siteOrigin}${path}`
});
