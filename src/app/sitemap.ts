import { MetadataRoute } from 'next';
import { ASSET_SPECS } from '@/lib/assets';
import { ALL_GUIDE_SLUGS } from '@/lib/guides';
import { ALL_CITY_SLUGS } from '@/lib/cities';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'always',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/hesaplama`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/zekat-hesaplama`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/birikim-hesaplama`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ekonomi-takvimi`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/widget`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/makaleler`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tcmb-kurlari`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/karsilastirma`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ekran`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hakkimizda`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/gizlilik-politikasi`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const assetRoutes: MetadataRoute.Sitemap = Object.keys(ASSET_SPECS).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: now,
    changeFrequency: 'always',
    priority: ['gram-altin', 'ceyrek-altin', '22-ayar-bilezik', 'cumhuriyet-altini', 'dolar', 'euro'].includes(slug)
      ? 0.95
      : 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = ALL_GUIDE_SLUGS.map((slug) => ({
    url: `${baseUrl}/altin/${slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const cityRoutes: MetadataRoute.Sitemap = ALL_CITY_SLUGS.map((slug) => ({
    url: `${baseUrl}/sehir/${slug}`,
    lastModified: now,
    changeFrequency: 'hourly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...assetRoutes, ...guideRoutes, ...cityRoutes];
}
