import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { SERVICE_CATALOG, servicePath } from '@/lib/services';

export const dynamic = 'force-static';

const withSlash = (path: string) => `${SITE_URL}${path.endsWith('/') ? path : `${path}/`}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: withSlash('/'), lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: withSlash('/services'), lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: withSlash('/about'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: withSlash('/contact'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: withSlash('/blog'), lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: withSlash('/tax-guides'), lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: withSlash('/gst-updates'), lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: withSlash('/business-guides'), lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: withSlash('/careers'), lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: withSlash('/privacy-policy'), lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: withSlash('/terms'), lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: withSlash('/refund-policy'), lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: withSlash('/disclaimer'), lastModified, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = SERVICE_CATALOG.map((service) => ({
    url: withSlash(servicePath(service)),
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const itemRoutes: MetadataRoute.Sitemap = SERVICE_CATALOG.flatMap((service) =>
    service.items.map((item) => ({
      url: withSlash(servicePath(service, item)),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))
  );

  return [...staticRoutes, ...categoryRoutes, ...itemRoutes];
}
