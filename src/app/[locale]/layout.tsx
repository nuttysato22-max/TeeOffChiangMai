import type { ReactNode } from 'react';

import type { Metadata } from 'next';
import { Cormorant_Garamond } from 'next/font/google';
import localFont from 'next/font/local';
import Script from 'next/script';
import { notFound } from 'next/navigation';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from 'next-themes';

import '@/app/globals.css';
import RevealEffects from '@/app/RevealEffects';
import SmoothScroll from '@/app/SmoothScroll';
import { CurrencyProvider } from '@/app/currency';
import { LanguageProvider } from '@/app/language';
import { isLocale, locales, siteOrigin } from '@/app/locales';
import { Toaster } from '@/registry/new-york-v4/ui/sonner';

const googleTagId = 'G-JPFQ07PMF9';
const googleAdsTagId = 'AW-16905434721';
const whatsappConversion = `${googleAdsTagId}/RUleCN7eqsYdEOHskf0-`;

const geistSans = localFont({
    src: '../fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900'
});
const display = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    style: ['normal', 'italic'],
    variable: '--font-display'
});
const geistMono = localFont({
    src: '../fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900'
});

export const metadata: Metadata = { metadataBase: new URL(siteOrigin) };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

const Layout = async ({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) => {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();

    return (
        // ? https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-app
        // ? https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
        <html suppressHydrationWarning lang={locale}>
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${display.variable} bg-background text-foreground overscroll-none antialiased`}>
                <ThemeProvider attribute='class'>
                    <SmoothScroll />
                    <RevealEffects />
                    <LanguageProvider language={locale}>
                        <CurrencyProvider>{children}</CurrencyProvider>
                    </LanguageProvider>
                    <Toaster />
                </ThemeProvider>
                <Analytics />
                <SpeedInsights />
                {process.env.NODE_ENV === 'production' && (
                    <>
                        <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`} strategy='afterInteractive' />
                        <Script id='google-tag' strategy='afterInteractive'>
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag() { window.dataLayer.push(arguments); }
                                gtag('js', new Date());
                                gtag('config', '${googleTagId}');
                                gtag('config', '${googleAdsTagId}', {
                                    send_page_view: false,
                                    allow_ad_personalization_signals: false
                                });

                                function reportWhatsAppClick(event) {
                                    if (event.type === 'auxclick' && event.button !== 1) return;
                                    const link = event.target instanceof Element && event.target.closest('a[href]');
                                    if (!(link instanceof HTMLAnchorElement) || link.hostname !== 'wa.me') return;

                                    gtag('event', 'conversion', { send_to: '${whatsappConversion}' });
                                }

                                document.addEventListener('click', reportWhatsAppClick, true);
                                document.addEventListener('auxclick', reportWhatsAppClick, true);
                            `}
                        </Script>
                    </>
                )}
            </body>
        </html>
    );
};

export default Layout;
