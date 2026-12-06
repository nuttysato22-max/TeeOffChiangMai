import type { MetadataRoute } from 'next';

import { siteOrigin } from '@/app/locales';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${siteOrigin}/sitemap.xml`
    };
}
