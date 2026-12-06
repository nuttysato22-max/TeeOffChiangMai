import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { isLocale, languageAlternates, localizedPath, siteOrigin, type Language, type SitePath } from '@/app/locales';

type PageCopy = Record<Language, [title: string, description: string]>;

const pages: Record<SitePath, PageCopy> = {
    '/': {
        en: ['Golf in Chiang Mai', 'Book a round or plan a golf holiday in Chiang Mai. We arrange tee times, green fees and private hotel transfers.'],
        ko: ['치앙마이 골프 여행과 라운드 예약', '치앙마이 골프 라운드와 골프 여행을 예약하세요. 티타임, 그린피, 전용 차량 호텔 왕복 이동을 준비해 드립니다.'],
        ja: ['チェンマイのゴルフ旅行とラウンド予約', 'チェンマイの日帰りゴルフやゴルフ旅行をご予約ください。ティータイム、グリーンフィー、専用車送迎を手配します。'],
        de: ['Golf in Chiang Mai', 'Buchen Sie eine Golfrunde oder planen Sie Ihren Golfurlaub in Chiang Mai. Wir organisieren Startzeiten, Greenfees und private Hoteltransfers.']
    },
    '/golf-tours': {
        en: ['Chiang Mai Golf Days & Tee Times', 'Compare seven Chiang Mai golf courses and book a round with green fees and private hotel transfers. See prices for one to four golfers.'],
        ko: ['치앙마이 하루 골프 및 티타임 예약', '치앙마이 골프장 7곳의 1~4인 요금을 비교하세요. 그린피와 전용 차량 호텔 왕복 이동이 포함됩니다.'],
        ja: ['チェンマイの日帰りゴルフとティータイム', 'チェンマイの7コースを比較。グリーンフィーと専用車のホテル送迎込みで、1〜4名の料金を確認できます。'],
        de: ['Golf in Chiang Mai: Tagesangebote & Startzeiten', 'Vergleichen Sie sieben Golfplätze in Chiang Mai. Die Preise für ein bis vier Personen enthalten Greenfee und private Hoteltransfers.']
    },
    '/golf-holidays': {
        en: ['Chiang Mai Golf Holidays & Packages', 'Plan a golf holiday in Chiang Mai and Northern Thailand. Choose two, three or four rounds per week, with private transfers and optional sightseeing.'],
        ko: ['치앙마이 골프 여행 및 패키지', '치앙마이와 태국 북부에서 골프 여행을 계획하세요. 주 2회, 3회 또는 4회 라운드와 전용 차량, 선택 관광을 준비합니다.'],
        ja: ['チェンマイのゴルフ旅行とパッケージ', 'チェンマイとタイ北部でゴルフ旅行を計画。週2、3、4ラウンドから選べ、専用車送迎やオプションの観光も手配できます。'],
        de: ['Golfurlaub in Chiang Mai & Golfpakete', 'Planen Sie Ihren Golfurlaub in Chiang Mai und Nordthailand. Wählen Sie zwei, drei oder vier Runden pro Woche mit privaten Transfers und optionalen Ausflügen.']
    },
    '/why-choose-us': {
        en: ['About Our Chiang Mai Golf Travel Team', 'Meet the local team arranging golf tee times, equipment rental, private hotel transfers and custom trips in Chiang Mai.'],
        ko: ['치앙마이 골프 여행 운영팀 소개', '치앙마이에서 티타임, 장비 대여, 전용 차량 호텔 이동과 맞춤 여행을 준비하는 현지 팀을 만나보세요.'],
        ja: ['チェンマイのゴルフ旅行を手配するチーム', 'ティータイム、用具レンタル、専用車のホテル送迎、オーダーメイド旅行を手配する現地チームをご紹介します。'],
        de: ['Unser Team für Golfreisen in Chiang Mai', 'Lernen Sie das lokale Team kennen, das Startzeiten, Leihausrüstung, private Hoteltransfers und individuelle Reisen in Chiang Mai organisiert.']
    },
    '/faq': {
        en: ['Chiang Mai Golf FAQ: Fees, Transfers & Booking', 'Find out what golf day prices include, how hotel pickup works and how to arrange caddies, club rental and golf holidays.'],
        ko: ['치앙마이 골프 자주 묻는 질문', '포함 요금, 호텔 픽업, 캐디, 골프 클럽 대여, 골프 여행과 예약에 관한 질문에 답해 드립니다.'],
        ja: ['チェンマイのゴルフ FAQ：料金・送迎・予約', '料金に含まれるもの、ホテル送迎、キャディ、クラブレンタル、ゴルフ旅行の予約についてご案内します。'],
        de: ['Golf in Chiang Mai: Fragen zu Preisen, Transfer & Buchung', 'Antworten zu Greenfees, Hotelabholung, Caddies, Leihschlägern und der Buchung eines Golfurlaubs in Chiang Mai.']
    }
};

export const pageMetadata = (path: SitePath) => async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();

    const [pageTitle, description] = pages[path][locale];
    const title = `${pageTitle} | Tee Off Chiang Mai`;
    const url = `${siteOrigin}${localizedPath(path, locale)}`;

    return {
        title,
        description,
        alternates: { canonical: url, languages: languageAlternates(path) },
        openGraph: { title, description, url, siteName: 'Tee Off Chiang Mai', type: 'website' }
    };
};
