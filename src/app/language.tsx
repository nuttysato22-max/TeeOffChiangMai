'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { translations } from '@/app/translations';

const languages = { en: 'English', ko: '한국어', ja: '日本語' } as const;
type Language = keyof typeof languages;

const storageKey = 'teeoff-language';
const LanguageContext = createContext({
    language: 'en' as Language,
    setLanguage: (_language: Language) => {}
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, updateLanguage] = useState<Language>('en');

    useEffect(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved === 'ko' || saved === 'ja') updateLanguage(saved);
        } catch {
            // The selector still works when storage is unavailable.
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = (value: Language) => {
        updateLanguage(value);
        try {
            localStorage.setItem(storageKey, value);
        } catch {
            // The current page still uses the selected language.
        }
    };

    return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
    const { language, setLanguage } = useContext(LanguageContext);
    const translate = (text: string) => (language === 'en' ? text : translations[text]?.[language] ?? text);

    return { language, setLanguage, translate };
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
    const { language, setLanguage, translate } = useLanguage();

    return (
        <div
            role='group'
            aria-label={translate('Language')}
            className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border p-0.5 ${light ? 'border-white/40' : 'border-[#14382a]/25'}`}>
            {Object.entries(languages).map(([code, name]) => (
                <button
                    key={code}
                    type='button'
                    lang={code}
                    aria-pressed={language === code}
                    onClick={() => setLanguage(code as Language)}
                    className={`min-h-7 rounded-full px-2 text-[0.68rem] font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a85a] ${
                        language === code
                            ? light ? 'bg-white text-[#14382a]' : 'bg-[#14382a] text-white'
                            : light ? 'text-white hover:bg-white/15' : 'text-[#14382a] hover:bg-[#14382a]/10'
                    }`}>
                    {name}
                </button>
            ))}
        </div>
    );
};
