import { getMarketData } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CalculatorSuite from '@/components/CalculatorSuite';
import Link from 'next/link';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Altın Hesaplama 2026 (Canlı) – Gram, Çeyrek, Bilezik ve Döviz Çevirici',
  description:
    'Canlı Kapalıçarşı fiyatlarıyla iki yönlü altın hesaplama aracı: gram altın, çeyrek altın, 22 ayar bilezik, düğün takı sepeti, kâr-zarar ve TL bütçe hesaplama.',
  alternates: {
    canonical: '/hesaplama',
  },
  openGraph: {
    title: 'Canlı Altın Hesaplama Merkezi | Altıncınız',
    description: 'Altın ↔ TL çevirici, çoklu düğün/portföy sepeti, kâr-zarar ve 24/22/18/14 ayar dönüştürücü.',
    url: 'https://altinciniz.com/hesaplama',
  },
};

export default async function CalculationPage() {
  const marketData = await getMarketData();
  const { items, updateDateLong } = marketData;

  const gramAltin = items.find((i) => i.slug === 'gram-altin');
  const ceyrek = items.find((i) => i.slug === 'ceyrek-altin');
  const bilezik22 = items.find((i) => i.slug === '22-ayar-bilezik');
  const tamAltin = items.find((i) => i.slug === 'tam-altin');
  const cumhuriyet = items.find((i) => i.slug === 'cumhuriyet-altini');
  const dolar = items.find((i) => i.slug === 'dolar');

  const sample10Gram = gramAltin ? formatAssetPrice(gramAltin.priceSelling * 10, gramAltin) : '—';
  const sample5Ceyrek = ceyrek ? formatAssetPrice(ceyrek.priceSelling * 5, ceyrek) : '—';
  const sample20Bilezik = bilezik22 ? formatAssetPrice(bilezik22.priceSelling * 20, bilezik22) : '—';

  const faqs = [
    {
      q: '10 gram altın bugün kaç TL eder?',
      a: `Canlı satış fiyatına göre 10 gram 24 ayar altın yaklaşık ${sample10Gram} değerindedir. Bozdurma (alış) karşılığını yukarıdaki hesaplama aracından görebilirsiniz.`,
    },
    {
      q: '20 gram 22 ayar bilezik ne kadar tutar?',
      a: `22 ayar gram baz satış fiyatına göre 20 gram bileziğin ham karşılığı ${sample20Bilezik} tutarındadır. Mağazada modele göre işçilik farkı eklenebilir.`,
    },
    {
      q: '5 adet çeyrek altın kaç TL yapar?',
      a: `Güncel Kapalıçarşı satış fiyatıyla 5 adet çeyrek altın toplam ${sample5Ceyrek} tutmaktadır.`,
    },
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Altın Hesaplama', item: `${siteUrl}/hesaplama` },
        ],
      },
      {
        '@type': 'WebApplication',
        name: 'Altıncınız Canlı Altın ve Döviz Hesaplama Merkezi',
        url: `${siteUrl}/hesaplama`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
      },
      {
        '@type': 'HowTo',
        name: 'Canlı Altın Fiyatı Nasıl Hesaplanır?',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Altın veya döviz türünü seçin', text: 'Gram altın, çeyrek, 22 ayar bilezik, Cumhuriyet veya döviz türlerinden birini seçin.' },
          { '@type': 'HowToStep', position: 2, name: 'Miktarı veya TL bütçenizi girin', text: 'Elinizdeki gram/adet miktarını veya ayırdığınız TL tutarını yazın.' },
          { '@type': 'HowToStep', position: 3, name: 'Alış ve Satış karşılıklarını okuyun', text: 'Bozdurma işlemi için Alış tutarını, satın alma için Satış tutarını anında görün.' },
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

  const quickPresets = [
    { label: '5 Gram Altın', item: gramAltin, qty: 5 },
    { label: '10 Gram Altın', item: gramAltin, qty: 10 },
    { label: '50 Gram Altın', item: gramAltin, qty: 50 },
    { label: '100 Gram Altın', item: gramAltin, qty: 100 },
    { label: '5 Adet Çeyrek Altın', item: ceyrek, qty: 5 },
    { label: '20 Gram 22 Ayar Bilezik', item: bilezik22, qty: 20 },
    { label: '3 Adet Tam Altın', item: tamAltin, qty: 3 },
    { label: '2 Adet Cumhuriyet Altını', item: cumhuriyet, qty: 2 },
    { label: '1.000 Amerikan Doları', item: dolar, qty: 1000 },
  ].filter((p): p is { label: string; item: NonNullable<typeof p.item>; qty: number } => Boolean(p.item));

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader activePath="/hesaplama" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Altın &amp; Döviz Hesaplama</span>
          </nav>

          <div>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Canlı Altın Hesaplama ve Çevirici Merkezi
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
              {updateDateLong} itibarıyla anlık güncellenen Kapalıçarşı kurları üzerinden çevirici, düğün/portföy sepeti, kâr-zarar ve ayar hesaplamalarını yapın.
            </p>
          </div>

          <CalculatorSuite defaultSlug="gram-altin" />

          <section className="card" style={{ overflow: 'hidden' }}>
            <div className="card-header">
              <h2 className="card-header-title">Sık Hesaplanan Altın ve Döviz Tutarları</h2>
              <span className="live-badge">Canlı</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="price-table" aria-label="Popüler hesaplama örnekleri">
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', paddingLeft: 14 }}>Hesaplama Kalemi</th>
                    <th style={{ textAlign: 'right' }}>Bozdurma (Alış)</th>
                    <th style={{ textAlign: 'right', paddingRight: 14 }}>Satış Tutarı</th>
                  </tr>
                </thead>
                <tbody>
                  {quickPresets.map(({ label, item, qty }) => (
                    <tr key={label}>
                      <td style={{ paddingLeft: 14 }}>
                        <Link href={`/${item.slug}`} className="price-name" style={{ textDecoration: 'none' }}>
                          {label}
                        </Link>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <span className="price-buy">{formatAssetPrice(item.priceBuying * qty, item)}</span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap', paddingRight: 14 }}>
                        <span className="price-sell">{formatAssetPrice(item.priceSelling * qty, item)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="responsive-two-col">
            <section className="seo-section">
              <h2>Altın Hesaplama Nasıl Yapılır?</h2>
              <p>
                Altın ve döviz hesaplamasında dikkat edilmesi gereken en önemli nokta, elinizdeki varlığı bozduracaksanız <strong>Alış</strong> sütununu, satın alacaksanız <strong>Satış</strong> sütununu referans almaktır.
              </p>
              <p>
                Örneğin elinizde 10 gram altın varsa, güncel satış değeri yaklaşık <strong>{sample10Gram}</strong> seviyesindedir. Yukarıdaki 4 sekmeli aracımızla hem TL bütçenizle kaç gram/adet alabileceğinizi hem de düğün takı sepetinizin toplamını anlık hesaplayabilirsiniz.
              </p>
            </section>

            <section className="seo-section">
              <h2>Hesaplama Hakkında Sık Sorulanlar</h2>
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
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
