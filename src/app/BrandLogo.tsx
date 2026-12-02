import Image from 'next/image';

const BrandLogo = ({ className }: { className: string }) => (
    <Image
        src='/images/brand/tee-off-chiang-mai-logo.webp'
        alt='Tee Off Chiang Mai'
        width={512}
        height={512}
        unoptimized
        className={className}
    />
);

export default BrandLogo;
