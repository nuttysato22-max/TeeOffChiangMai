'use client';

import { useRef, useState } from 'react';

import { T, LocalizedLink as Link } from '@/app/language';

import CourseImage from '@/app/CourseImage';
import { getHolidayPackage, holidayTiers } from '@/app/golf-data';
import { Price } from '@/app/currency';

import { ArrowUpRight } from 'lucide-react';

/** The three golf holiday packages (Essential, Classic, Premium) as photo cards, priced for 3 rounds. */
const PackageCards = ({ className = '' }: { className?: string }) => {
    const track = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    return (
        <div className={className}>
            <div
                ref={track}
                onScroll={(event) => {
                    const list = event.currentTarget;
                    const last = list.children.length - 1;
                    const stride = (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft;
                    const atEnd = list.scrollLeft > 0 && list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
                    setActive(atEnd ? last : Math.min(last, Math.round(list.scrollLeft / Math.max(1, stride))));
                }}
                className='flex snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-3 md:gap-5 md:overflow-visible'>
                {holidayTiers.map((tier, index) => {
                    const pkg = getHolidayPackage(tier.id, 3);
                    const cover = tier.image;

                    return (
                        <Link
                            key={tier.id}
                            href='/golf-holidays#packages'
                            data-reveal='card'
                            style={{ transitionDelay: `${index * 90}ms` }}
                            className='group relative isolate flex aspect-[4/5] min-w-0 shrink-0 basis-[88%] snap-start snap-always flex-col justify-end overflow-hidden rounded-md p-5 text-white last:snap-end md:p-7'>
                            <CourseImage
                                src={cover}
                                alt={tier.name}
                                className='absolute inset-0 -z-10'
                                imgClassName='transition duration-700 group-hover:scale-105'
                            />
                            <div className='absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,28,20,0.05)_25%,rgba(10,28,20,0.9)_100%)]' />
                            <h3 className='travel-display text-4xl'><T text={tier.name} /></h3>
                            <p className='mt-2 text-sm text-white/75'>{pkg.courses.map((c) => c.shortName).join(' · ')}</p>
                            <div className='mt-5 flex items-end justify-between border-t border-white/25 pt-4'>
                                <p className='text-sm text-white/80'>
                                    <T text="3 rounds from" />
                                    <span className='travel-display block text-3xl text-white'>
                                        <Price thb={pkg.golfFromPerGolfer4} />
                                    </span>
                                </p>
                                <span className='flex size-10 items-center justify-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-[#14382a]'>
                                    <ArrowUpRight className='size-4' />
                                </span>
                            </div>
                        </Link>
                    );
                })}
            </div>
            <div className='mt-2 flex justify-center md:hidden'>
                {holidayTiers.map((tier, index) => (
                    <button
                        key={tier.id}
                        type='button'
                        aria-current={active === index ? 'true' : undefined}
                        onClick={() => {
                            const list = track.current;
                            const card = list?.children[index];
                            if (list && card) {
                                list.scrollTo({ left: list.scrollLeft + card.getBoundingClientRect().left - list.getBoundingClientRect().left });
                            }
                        }}
                        className='grid size-11 place-items-center rounded-full'>
                        <span className='sr-only'><T text={tier.name} /></span>
                        <span aria-hidden className={`size-2 rounded-full ${active === index ? 'bg-[#14382a]' : 'bg-[#14382a]/30'}`} />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PackageCards;
