import { getMarketData } from '@/lib/api';
import { getAssetSpec, formatAssetPrice, SLUG_REDIRECTS } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import LiveAssetDetailView from '@/components/LiveAssetDetailView';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const redirectTarget = SLUG_REDIRECTS[params.slug];
  if (redirectTarget) {
    return { title: 'Yönlendiriliyor...' };
  }

  const spec = getAssetSpec(params.slug);
  if (!spec) {
    return { title: 'Sayfa Bulunamadı' };
  }

  const { items, updateDateLong } = await getMarketData();
  const item = items.find((i) => i.slug === spec.slug);
  const priceText = item ? formatAssetPrice(item.priceSelling, item) : '';

  const title = priceText
    ? `${spec.name} Fiyatı: ${priceText} (${updateDateLong}) – Bugün Ne Kadar?`
    : `${spec.name} Fiyatı (Canlı) – ${spec.seoTitleSuffix}`;

  const description = item
    ? `${updateDateLong} canlı ${spec.name} alış ${formatAssetPrice(item.priceBuying, item)}, satış ${priceText}. ${spec.seoLead}`
    : spec.seoLead;

  return {
    title,
    description,
    alternates: {
      canonical: `/${spec.slug}`,
    },
    openGraph: {
      title: `${spec.name} Canlı Fiyatı ${priceText} | Altıncınız`,
      description,
      url: `https://altinciniz.com/${spec.slug}`,
    },
  };
}

export default async function AssetDetailPage({ params }: { params: { slug: string } }) {
  const redirectTarget = SLUG_REDIRECTS[params.slug];
  if (redirectTarget) {
    permanentRedirect(`/${redirectTarget}`);
  }

  const spec = getAssetSpec(params.slug);
  if (!spec) {
    notFound();
  }

  const marketData = await getMarketData();
  const { items, updateDateLong, updatedIso } = marketData;
  const item = items.find((i) => i.slug === spec.slug);

  if (!item) {
    notFound();
  }

  const spread = Math.max(0, item.priceSelling - item.priceBuying);
  const spreadPct = item.priceSelling > 0 ? (spread / item.priceSelling) * 100 : 0;
  const categoryLabel =
    item.type === 'gold' ? 'Altın Fiyatları' : item.type === 'currency' ? 'Döviz Kurları' : 'Değerli Madenler';
  const buyStr = formatAssetPrice(item.priceBuying, item);
  const sellStr = formatAssetPrice(item.priceSelling, item);

  const faqs = [
    {
      q: `Bugün ${spec.name} alış ve satış fiyatı ne kadar?`,
      a: `${updateDateLong} canlı verilerine göre ${spec.name} alış (bozdurma) fiyatı ${buyStr}, satış fiyatı ise ${sellStr} seviyesindedir.`,
    },
    {
      q: `${spec.name} alış-satış makası ne kadar?`,
      a: `Anlık piyasa ekranına göre ${spec.name} için alış ile satış arasındaki makas ${formatAssetPrice(spread, item)} (yaklaşık %${spreadPct.toFixed(2)}) düzeyindedir.`,
    },
    ...spec.extraFaq,
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: categoryLabel, item: siteUrl },
          { '@type': 'ListItem', position: 3, name: spec.name, item: `${siteUrl}/${spec.slug}` },
        ],
      },
      {
        '@type': 'FinancialProduct',
        name: spec.name,
        description: spec.seoLead,
        url: `${siteUrl}/${spec.slug}`,
        offers: item.unit !== 'RATIO'
          ? {
              '@type': 'Offer',
              priceCurrency: item.unit === 'USD' ? 'USD' : 'TRY',
              price: item.priceSelling,
              availability: 'https://schema.org/InStock',
              priceValidUntil: updatedIso.slice(0, 10),
            }
          : undefined,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader activePath={`/${spec.slug}`} />
      <main className="page-wrapper">
        <LiveAssetDetailView slug={spec.slug} />
      </main>
      <SiteFooter />
    </LiveMarketProvider>
  );
}
