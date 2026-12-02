import { T } from '@/app/language';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, BedDouble, CarFront, Flag, MapPinned } from 'lucide-react';

import PageHero from '@/app/PageHero';
import ParallaxBackground from '@/app/ParallaxBackground';
import SiteFooter from '@/app/SiteFooter';
import SiteHeader from '@/app/SiteHeader';
import HolidayPackages from '@/app/golf-holidays/HolidayPackages';
import SightseeingTrips from '@/app/golf-holidays/SightseeingTrips';
import WeekPlanner from '@/app/golf-holidays/WeekPlanner';
import { holidayLink } from '@/app/golf-data';
import { beigeSection, patternedLight } from '@/app/section-backgrounds';

export const metadata: Metadata = {
    title: 'Golf Holidays | Tee Off Chiang Mai',
    description:
        'One- and two-week golf holidays in Northern Thailand. Choose a package or plan your own week: tee times, private transport, overnight stays and sightseeing arranged for your group.'
};

const included = [
    { title: 'Tee times', text: 'Chiang Mai & Chiang Rai courses', icon: Flag },
    { title: 'Private transport', text: 'With space for golf bags', icon: CarFront },
    { title: 'Overnight stays', text: 'Where your route needs them', icon: BedDouble },
    { title: 'Sightseeing', text: 'Planned around your rounds', icon: MapPinned }
];

const GolfHolidaysPage = () => {
    return (
        <main className='bg-[#f8f5ee] text-slate-900'>
            <SiteHeader />

            <PageHero
                title={
                    <>
                        <T text="Golf holidays" />{' '}<span className='text-[#e2c886] italic'><T text="in Northern Thailand" /></span>
                    </>
                }
                subtitle='A week of golf in the mountains, with days out in between.'
                image='/images/golf/highlands/cover.webp'>
                <div className='flex flex-col gap-3 sm:flex-row'>
                    <Link href='#packages' className='btn-lux-gold inline-flex items-center justify-center gap-2'>
                        <T text="See packages" />
                        <ArrowRight className='size-3.5' />
                    </Link>
                    <Link href='#plan-your-week' className='btn-lux-ghost-light inline-flex items-center justify-center gap-2'>
                        <T text="Plan your own week" />
                    </Link>
                </div>
            </PageHero>

            {/* What's included */}
            <section className='leaf-overlay relative border-b border-[#14382a]/8 py-10 sm:py-12' style={patternedLight}>
                <ul className='mx-auto grid max-w-[90rem] gap-x-6 gap-y-6 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8'>
                    {included.map(({ title, text, icon: Icon }, index) => (
                        <li
                            key={title}
                            data-reveal='card'
                            style={{ transitionDelay: `${index * 90}ms` }}
                            className='flex items-center gap-4'>
                            <span className='lux-icon flex-none'>
                                <Icon className='size-[1.1rem]' strokeWidth={1.5} />
                            </span>
                            <div>
                                <p className='travel-display text-xl leading-tight text-[#14382a]'><T text={title} /></p>
                                <p className='mt-0.5 text-xs text-slate-500'><T text={text} /></p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Packages */}
            <section id='packages' className='leaf-overlay relative scroll-mt-20 py-20 sm:py-24' style={beigeSection}>
                <div className='mx-auto max-w-[90rem] px-5 sm:px-6 lg:px-8'>
                    <h2 data-reveal className='travel-display mb-10 text-center text-[2.6rem] leading-tight text-[#14382a] sm:text-[3.4rem]'>
                        <T text="Choose" />{' '}<span className='italic'><T text="your week of golf" /></span>
                    </h2>
                    <HolidayPackages />
                </div>
            </section>

            {/* Custom week */}
            <section id='plan-your-week' className='relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-28'>
                <ParallaxBackground src='/images/golf/summit-green-valley/aerial-clubhouse.webp' />
                <div className='absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,28,20,0.82)_0%,rgba(10,28,20,0.7)_40%,rgba(10,28,20,0.88)_100%)]' />
                <div className='mx-auto max-w-[90rem] px-5 sm:px-6 lg:px-8'>
                    <div data-reveal className='mx-auto mb-10 max-w-2xl text-center text-white'>
                        <h2 className='travel-display text-[2.6rem] leading-tight sm:text-[3.4rem]'>
                            <T text="Or plan" />{' '}<span className='text-[#e2c886] italic'><T text="your own week" /></span>
                        </h2>
                        <p className='mt-3 text-base text-white/75'><T text="Choose a course or a day off for each day." /></p>
                    </div>
                    <div data-reveal='soft-scale'>
                        <WeekPlanner />
                    </div>
                </div>
            </section>

            {/* Days off */}
            <section className='leaf-overlay relative border-t border-[#14382a]/8 py-20 sm:py-24' style={patternedLight}>
                <div className='mx-auto max-w-[90rem] px-5 text-white sm:px-6 lg:px-8'>
                    <h2 data-reveal='text-left' className='travel-display text-[2.6rem] leading-tight text-[#14382a] sm:text-[3.4rem]'>
                        <T text="Between" />{' '}<span className='italic'><T text="rounds" /></span>
                    </h2>
                    <p data-reveal='text-left' style={{ transitionDelay: '100ms' }} className='mt-3 text-base text-slate-600'><T text="Private day trips with our own drivers — price per car for your group." /></p>
                    <SightseeingTrips />
                </div>
            </section>

            {/* Closing CTA */}
            <section
                className='relative isolate overflow-hidden py-24 sm:py-32'
                style={{ backgroundImage: "url('/images/golf/highlands/sunrise.webp')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className='absolute inset-0 -z-10 bg-[#0f2a1f]/70' />
                <div data-reveal='soft-scale' className='mx-auto max-w-3xl px-5 text-center text-white sm:px-6'>
                    <h2 className='travel-display text-[2.6rem] leading-tight sm:text-6xl'>
                        <T text="Two weeks? Bigger group?" />{' '}<span className='text-[#e2c886] italic'><T text="We’ll plan it." /></span>
                    </h2>
                    <Link
                        href={holidayLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='btn-lux-gold mt-9 inline-flex items-center justify-center gap-2'>
                        <T text="Plan my golf holiday" />
                        <ArrowUpRight className='size-3.5' />
                    </Link>
                </div>
            </section>

            <SiteFooter />
        </main>
    );
};

export default GolfHolidaysPage;
