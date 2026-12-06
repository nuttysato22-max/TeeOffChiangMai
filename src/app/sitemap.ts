import type { MetadataRoute } from 'next';

import { languageAlternates, locales, localizedPath, siteOrigin, sitePaths } from '@/app/locales';

export default function sitemap(): MetadataRoute.Sitemap {
    return sitePaths.flatMap((path) =>
        locales.map((locale) => ({
            url: `${siteOrigin}${localizedPath(path, locale)}`,
            alternates: { languages: languageAlternates(path) }
        }))
    );
}
