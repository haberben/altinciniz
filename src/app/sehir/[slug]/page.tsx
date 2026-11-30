import { getMarketData } from '@/lib/api';
import { TURKISH_CITIES } from '@/lib/cities';
import { formatAssetPrice } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GoldTabTable from '@/components/GoldTabTable';
import Converter from '@/components/Converter';
import PriceCard from '@/components/PriceCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const revalidate = 30;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const city = TURKISH_CITIES[params.slug];
  if (!city) return { title: 'Şehir Bulunamadı' };

  const { items, updateDateLong } = await getMarketData();
  const gram = items.find((i) => i.slug === 'gram-altin');
  const gramText = gram ? formatAssetPrice(gram.priceSelling, gram) : '';

  return {
    title: `${city.name} Altın Fiyatları (${updateDateLong}) – ${gramText ? `Gram: ${gramText}` : 'Canlı'} | Altıncınız`,
    description: city.description,
    alternates: { canonical: `/sehir/${city.slug}` },
    openGraph: {
      title: `${city.name} Canlı Altın Fiyatları | Altıncınız`,
      description: city.description,
      url: `https://altinciniz.com/sehir/${city.slug}`,
    },
  };
}

export default async function CityGoldPage({ params }: { params: { slug: string } }) {
  const city = TURKISH_CITIES[params.slug];
  if (!city) notFound();

  const marketData = await getMarketData();
  const { items, serbestItems, updateDateLong } = marketData;
  const golds = items.filter((i) => i.type === 'gold');
  const gram = items.find((i) => i.slug === 'gram-altin');
  const ceyrek = items.find((i) => i.slug === 'ceyrek-altin');
  const bilezik = items.find((i) => i.slug === '22-ayar-bilezik');
  const dolar = items.find((i) => i.slug === 'dolar');

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const faqs = [
    {
      q: `${city.name} gram altın fiyatı bugün ne kadar?`,
      a: `${updateDateLong} güncel piyasa verilerine göre baz gram altın alış ${gram ? formatAssetPrice(gram.priceBuying, gram) : 'tabloda'}, satış ${gram ? formatAssetPrice(gram.priceSelling, gram) : 'canlı olarak'} seviyesindedir.`,
    },
    {
      q: `${city.name} kuyumcu fiyatları neden Kapalıçarşı'dan küçük farklar gösterebilir?`,
      a: `Şehir içi nakliye, sigorta maliyetleri, işçilik oranı ve bölgesel fiziki arz-talep dengesi nedeniyle ${city.name} kuyumcu vitrinlerinde anlık ekran fiyatına kıyasla küçük farklar görülebilir.`,
    },
  ];

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: `${city.name} Altın Fiyatları`, item: `${siteUrl}/sehir/${city.slug}` },
        ],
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
      <SiteHeader activePath="/" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{city.name} Altın Fiyatları</span>
          </nav>

          <div className="card" style={{ padding: '22px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>{city.marketName}</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              {city.name} Canlı Altın Fiyatları ({updateDateLong})
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, maxWidth: 820 }}>
              {city.localInsight}
            </p>
          </div>

          <div className="summary-grid">
            {[gram, ceyrek, bilezik, dolar]
              .filter((x): x is NonNullable<typeof x> => Boolean(x))
              .map((item) => (
                <PriceCard key={item.slug} item={item} />
              ))}
          </div>

          <GoldTabTable items={golds} serbestItems={serbestItems} />

          <Converter items={items} defaultSlug="gram-altin" />

          <div className="responsive-two-col">
            <section className="seo-section">
              <h2>{city.name} Piyasasında Öne Çıkan Altın Türleri</h2>
              <p>
                <strong>Öne Çıkanlar:</strong> {city.popularAsset}.
              </p>
              <p>{city.description}</p>
            </section>

            <section className="seo-section">
              <h2>{city.name} Altın Piyasası SSS</h2>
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

          <section className="seo-section">
            <h2>Diğer İllerde Altın Fiyatları</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Object.values(TURKISH_CITIES)
                .filter((c) => c.slug !== city.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/sehir/${c.slug}`}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: '1px solid var(--border)',
                      background: 'var(--bg-table-h)',
                      color: 'var(--text-secondary)',
                      fontSize: 12,
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    {c.name} Altın Fiyatları
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
