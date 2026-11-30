import { getMarketData } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ZekatCalculator from '@/components/ZekatCalculator';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Altın Zekat Hesaplama 2026 (Canlı) – 80,18 Gram Nisap Miktarı Ne Kadar?',
  description:
    'Canlı gram altın ve 22 ayar bilezik kuruyla altın zekat hesaplama aracı. 80,18 gram nisap sınırı bugün kaç TL eder? 1/40 (%2,5) altın ve nakit zekatınızı hesaplayın.',
  alternates: { canonical: '/zekat-hesaplama' },
};

export default async function ZekatPage() {
  const marketData = await getMarketData();
  const hasItem = marketData.items.find((i) => i.slug === 'has-altin') || marketData.items.find((i) => i.slug === 'gram-altin');
  const nisapPrice = hasItem ? formatAssetPrice(hasItem.priceBuying * 80.18, hasItem) : '—';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const faqs = [
    {
      q: '80,18 gram altın nisap miktarı bugün kaç TL eder?',
      a: `Güncel has altın alış kuruna göre 80,18 gram altın nisap sınırı yaklaşık ${nisapPrice} seviyesindedir.`,
    },
    {
      q: '22 ayar bileziğin zekatı nasıl hesaplanır?',
      a: '22 ayar altın %91,6 saf altın içerdiği için önce toplam 22 ayar gramaj 0,916 ile çarpılarak saf has karşılığı bulunur, ardından toplam varlık 40’a (%2,5) bölünür.',
    },
    {
      q: 'Altın zekatı alış fiyatından mı satış fiyatından mı hesaplanır?',
      a: 'Zekat hesaplamasında eldeki altının o gün satılması halinde ele geçecek gerçek bozdurma (alış) değeri esas alınır.',
    },
  ];

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Altın Zekat Hesaplama', item: `${siteUrl}/zekat-hesaplama` },
        ],
      },
      {
        '@type': 'WebApplication',
        name: 'Altıncınız Canlı Altın Zekat Hesaplayıcı',
        url: `${siteUrl}/zekat-hesaplama`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/hesaplama" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <Link href="/hesaplama">Hesaplama</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Zekat Hesaplama</span>
          </nav>

          <div>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Canlı Altın ve Nakit Zekat Hesaplama (2026)
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
              Elinizdeki 24 ayar, 22 ayar bilezik, çeyrek, tam, Cumhuriyet altını ve nakit birikimlerinizi anlık alış kuruyla hesaplayın. Bugün 80,18 gr nisap sınırı yaklaşık <strong>{nisapPrice}</strong> düzeyindedir.
            </p>
          </div>

          <ZekatCalculator />

          <section className="seo-section">
            <h2>Altın Zekatı Nasıl Hesaplanır?</h2>
            <p>
              Temel ihtiyaçlar ve borçlar düşüldükten sonra nisap miktarına (80,18 gram has altın veya bu tutarda nakit/ticaret malı) ulaşıp üzerinden bir kameri yıl (354 gün) geçen varlıkların kırkta biri (%2,5) zekat olarak verilir.
            </p>
          </section>

          <section className="seo-section">
            <h2>Zekat Hesaplama Sık Sorulan Sorular</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {faqs.map(({ q, a }) => (
                <details key={q} open style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                  <summary style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', cursor: 'pointer' }}>{q}</summary>
                  <p style={{ marginTop: 6 }}>{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
