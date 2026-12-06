'use client';

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

import { languages, localizedPath, unlocalizedPath, type Language } from '@/app/locales';
import { translations } from '@/app/translations';
import { germanTranslations } from '@/app/translations.de';

const LanguageContext = createContext<Language>('en');

export const LanguageProvider = ({ children, language }: { children: ReactNode; language: Language }) => (
    <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>
);

export const useLanguage = () => {
    const language = useContext(LanguageContext);
    const translate = (text: string) => {
        if (language === 'en') return text;
        if (language === 'de') return germanTranslations[text] ?? text;

        return translations[text]?.[language] ?? text;
    };

    return { language, translate };
};

export const LocalizedLink = ({ href, ...props }: ComponentProps<typeof NextLink>) => {
    const { language } = useLanguage();
    const path = typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')
        ? localizedPath(href, language)
        : href;

    return <NextLink href={path} {...props} />;
};

export const T = ({ text }: { text: string }) => {
    const { translate } = useLanguage();

    return translate(text);
};

export const LocaleSelect = ({
    label,
    value,
    onChange,
    light = false,
    children
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    light?: boolean;
    children: ReactNode;
}) => (
    <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-8 rounded-full border bg-transparent px-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a85a] [&>option]:bg-[#f8f5ee] [&>option]:text-[#14382a] ${light ? 'border-white/40 text-white' : 'border-[#14382a]/25 text-[#14382a]'}`}>
        {children}
    </select>
);

export const LanguageSelector = ({ light = false }: { light?: boolean }) => {
    const { language, translate } = useLanguage();
    const pathname = unlocalizedPath(usePathname());

    return (
        <div
            role='group'
            aria-label={translate('Language')}
            className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border p-0.5 ${light ? 'border-white/40' : 'border-[#14382a]/25'}`}>
            {Object.entries(languages).map(([code, name]) => (
                <NextLink
                    key={code}
                    href={localizedPath(pathname, code as Language)}
                    hrefLang={code}
                    lang={code}
                    aria-current={language === code ? 'page' : undefined}
                    className={`inline-flex min-h-7 items-center rounded-full px-1.5 sm:px-2 text-[0.68rem] font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a85a] ${
                        language === code
                            ? light ? 'bg-white text-[#14382a]' : 'bg-[#14382a] text-white'
                            : light ? 'text-white hover:bg-white/15' : 'text-[#14382a] hover:bg-[#14382a]/10'
                    }`}>
                    {name}
                </NextLink>
            ))}
        </div>
    );
};
