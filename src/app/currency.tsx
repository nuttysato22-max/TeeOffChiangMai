'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { LocaleSelect, useLanguage } from '@/app/language';

export const currencies = ['THB', 'EUR', 'USD', 'KRW', 'JPY'] as const;
export type Currency = (typeof currencies)[number];
const foreignCurrencies = currencies.slice(1);

/** Late 2026 reference rates per THB, used when the Frankfurter request is unavailable. */
const FALLBACK_RATES: Record<Currency, number> = { THB: 1, EUR: 0.026891, USD: 0.029551, KRW: 39.582, JPY: 4.7203 };
const STORAGE_KEY = 'teeoff-currency';

type CurrencyState = {
    currency: Currency;
    setCurrency: (c: Currency) => void;
    rates: Record<Currency, number>;
};

const CurrencyContext = createContext<CurrencyState>({
    currency: 'THB',
    setCurrency: () => {},
    rates: FALLBACK_RATES
});

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
    const [currency, setCurrencyState] = useState<Currency>('THB');
    const [rates, setRates] = useState(FALLBACK_RATES);

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY) as Currency | null;
            if (saved && currencies.includes(saved)) setCurrencyState(saved);
        } catch {
            // storage unavailable: keep THB
        }

        fetch(`https://api.frankfurter.dev/v1/latest?base=THB&symbols=${foreignCurrencies.join(',')}`)
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                const latest = { ...FALLBACK_RATES };
                for (const code of foreignCurrencies) {
                    const rate = data?.rates?.[code];
                    if (typeof rate === 'number' && Number.isFinite(rate) && rate > 0) latest[code] = rate;
                }
                setRates(latest);
            })
            .catch(() => {
                // offline or blocked: fallback rates stay
            });
    }, []);

    const setCurrency = (c: Currency) => {
        setCurrencyState(c);
        try {
            window.localStorage.setItem(STORAGE_KEY, c);
        } catch {
            // ignore
        }
    };

    return <CurrencyContext.Provider value={{ currency, setCurrency, rates }}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = () => useContext(CurrencyContext);

const symbols: Record<Currency, string> = { THB: '', EUR: '€', USD: '$', KRW: '₩', JPY: '¥' };

export const formatMoney = (thb: number, currency: Currency, rates: Record<Currency, number>) => {
    if (currency === 'THB') return `${Math.round(thb).toLocaleString('en-US')} THB`;
    const value = Math.round(thb * rates[currency]);

    return `${symbols[currency]}${value.toLocaleString('en-US')}`;
};

/** Displays a THB amount in the visitor's chosen currency. */
export const Price = ({ thb }: { thb: number }) => {
    const { currency, rates } = useCurrency();

    const { translate } = useLanguage();
    const amount = formatMoney(thb, currency, rates);

    return currency === 'THB'
        ? amount
        : <span title={`${translate('Estimated conversion')} · ${formatMoney(thb, 'THB', rates)}`}>≈{amount}</span>;
};

export const CurrencySelector = ({ light }: { light?: boolean }) => {
    const { currency, setCurrency } = useCurrency();
    const { translate } = useLanguage();

    return (
        <LocaleSelect label={translate('Currency')} value={currency} onChange={(value) => setCurrency(value as Currency)} light={light}>
            {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
        </LocaleSelect>
    );
};
