import { T, LocalizedLink as Link } from '@/app/language';

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

import BrandLogo from '@/app/BrandLogo';
import { bookingLink, golfCourses, holidayLink, holidayTiers } from '@/app/golf-data';
import { chiangMaiDriverUrl } from '@/app/reviews-data';
import { navLinks } from '@/app/site-nav';

const columnTitle = 'text-[0.62rem] font-semibold tracking-[0.28em] text-[#e2c886] uppercase';
const linkClass = 'text-sm text-white/70 transition hover:text-white';

const SiteFooter = () => {
    return (
        <footer className='relative overflow-hidden bg-[#0c241a] text-white'>
            <div className='h-px bg-[linear-gradient(90deg,transparent,rgba(201,168,90,0.7),transparent)]' />

            {/* CTA strip */}
            <div className='mx-auto flex max-w-[90rem] flex-col gap-6 px-5 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8'>
                <div className='flex items-center gap-6'>
                    <BrandLogo className='size-24 shrink-0 sm:size-28' />
                    <p className='travel-display max-w-md text-3xl leading-tight sm:text-4xl'>
                        <T text="Your round," />{' '}<span className='text-[#e2c886] italic'><T text="arranged." /></span>
                    </p>
                </div>
                <div className='flex flex-col gap-3 sm:flex-row'>
                    <Link
                        href={holidayLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='btn-lux-gold inline-flex items-center justify-center gap-2'>
                        <T text="Plan my golf holiday" />
                        <ArrowUpRight className='size-3.5' />
                    </Link>
                    <Link
                        href={bookingLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='btn-lux-ghost-light inline-flex items-center justify-center gap-2'>
                        <T text="Book a round" />
                    </Link>
                </div>
            </div>

            {/* Link columns */}
            <div className='mx-auto grid max-w-[90rem] gap-10 border-t border-white/10 px-5 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8'>
                <div>
                    <p className={columnTitle}><T text="Explore" /></p>
                    <nav className='mt-5 grid gap-3'>
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={linkClass}>
                                <T text={link.label} />
                            </Link>
                        ))}
                    </nav>
                </div>

                <div>
                    <p className={columnTitle}><T text="Golf holidays" /></p>
                    <nav className='mt-5 grid gap-3'>
                        {holidayTiers.map((tier) => (
                            <Link key={tier.id} href='/golf-holidays#packages' className={linkClass}>
                                <T text={tier.name} />{' '}<T text="package" />
                            </Link>
                        ))}
                        <Link href='/golf-holidays#plan-your-week' className={linkClass}>
                            <T text="Plan your own week" />
                        </Link>
                    </nav>
                </div>

                <div>
                    <p className={columnTitle}><T text="Courses" /></p>
                    <nav className='mt-5 grid gap-3'>
                        {golfCourses.map((course) => (
                            <Link key={course.slug} href={`/golf-tours#${course.slug}`} className={linkClass}>
                                {course.shortName}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div>
                    <p className={columnTitle}><T text="Contact" /></p>
                    <div className='mt-5 grid gap-4 text-sm text-white/70'>
                        <a
                            className='flex items-center gap-3 transition hover:text-white'
                            href={bookingLink}
                            target='_blank'
                            rel='noopener noreferrer'>
                            <MessageCircle className='size-4 flex-none text-[#e2c886]' strokeWidth={1.5} />
                            <T text="WhatsApp" />
                        </a>
                        <a className='flex items-center gap-3 transition hover:text-white' href='tel:+66931246329'>
                            <Phone className='size-4 flex-none text-[#e2c886]' strokeWidth={1.5} />
                            +66 93 124 6329
                        </a>
                        <a
                            className='flex items-center gap-3 break-all transition hover:text-white'
                            href='mailto:travel@chiang-mai-driver.com'>
                            <Mail className='size-4 flex-none text-[#e2c886]' strokeWidth={1.5} />
                            travel@chiang-mai-driver.com
                        </a>
                        <p className='flex items-center gap-3'>
                            <MapPin className='size-4 flex-none text-[#e2c886]' strokeWidth={1.5} />
                            <T text="Chiang Mai, Thailand" />
                        </p>
                    </div>
                    <div className='mt-7 border-t border-white/15 pt-5'>
                        <p className={columnTitle}><T text="From the same team" /></p>
                        <a href={chiangMaiDriverUrl} className='mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white'>
                            Chiang Mai Driver by May
                            <ArrowUpRight aria-hidden='true' className='size-3.5' />
                        </a>
                        <p className='mt-2 text-sm leading-relaxed text-white/70'>
                            <T text="Private drivers, airport transfers, and custom tours in Northern Thailand." />
                        </p>
                    </div>
                </div>
            </div>

            {/* Big wordmark */}
            <div aria-hidden='true' className='pointer-events-none select-none overflow-hidden px-5 sm:px-6 lg:px-8'>
                <p className='travel-display mx-auto max-w-[90rem] translate-y-[18%] text-center text-[min(12.5vw,9.4rem)] leading-[0.8] whitespace-nowrap text-white/[0.06]'>
                    <T text="Tee Off" />{' '}<span className='italic'><T text="Chiang Mai" /></span>
                </p>
            </div>

            {/* Bottom bar */}
            <div className='relative border-t border-white/10'>
                <div className='mx-auto flex max-w-[90rem] flex-col gap-2 px-5 py-6 text-xs text-white/45 sm:flex-row sm:justify-between sm:px-6 lg:px-8'>
                    <p>© {new Date().getFullYear()}<T text="Tee Off Chiang Mai. Golf holidays and golf days in Northern Thailand." /></p>
                    <p><T text="Operated by NORTHBOUND TRAVEL CO., LTD." /></p>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;
