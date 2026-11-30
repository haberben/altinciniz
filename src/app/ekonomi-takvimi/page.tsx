import { getMarketData } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PriceCard from '@/components/PriceCard';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Altın & Döviz Ekonomi Takvimi – Fed, TCMB ve Enflasyon Etkisi',
  description:
    'TCMB PPK faiz kararı, ABD Merkez Bankası (Fed) FOMC toplantıları, TÜİK enflasyon ve ABD tarım dışı istihdam verilerinin gram altın ve dolar üzerindeki etkisi.',
  alternates: { canonical: '/ekonomi-takvimi' },
};

const MACRO_EVENTS = [
  {
    title: 'TCMB Para Politikası Kurulu (PPK) Faiz Kararı',
    schedule: 'Aylık Toplantı · Açıklama Saati: TSİ 14:00',
    impact: 'Dolar/TL ve Yerel Gram Altın',
    effect: 'Beklenenden yüksek faiz artışı veya sıkı duruş TL’yi destekleyerek kur kaynaklı yükselişi frenleyebilir; güvercin mesajlar veya faiz indirimi döviz ve gram altında hareketliliği artırabilir.',
  },
  {
    title: 'Fed (FOMC) Faiz Kararı ve Powell Açıklamaları',
    schedule: 'Yılda 8 Toplantı · Açıklama Saati: TSİ 21:00 / 22:00',
    impact: 'Ons Altın (XAU/USD) ve Dolar Endeksi',
    effect: 'Fed’in faiz indirim sinyalleri ABD tahvil reel faizlerini aşağı çekerek Ons Altını doğrudan yukarı destekler; şahin faiz duruşu ons üzerinde kısa vadeli baskı oluşturabilir.',
  },
  {
    title: 'TÜİK Türkiye Enflasyon (TÜFE) Verisi',
    schedule: 'Her Ayın 3’ü (Hafta sonuna denk gelirse ilk iş günü) · TSİ 10:00',
    impact: 'TL Varlıklar & Enflasyon Koruması Talebi',
    effect: 'Enflasyon beklentilerinin üzerinde gelen veriler, yerli yatırımcının alım gücünü korumak amacıyla fiziki altın ve dövize yönelmesini hızlandırabilir.',
  },
  {
    title: 'ABD Enflasyon (CPI) ve Tarım Dışı İstihdam (NFP)',
    schedule: 'NFP: Her Ayın İlk Cuması (TSİ 15:30/16:30) · CPI: Aylık',
    impact: 'Küresel Ons Altın & Gümüş Volatilitesi',
    effect: 'ABD istihdamında yavaşlama veya enflasyonda gerileme Fed indirim beklentisini güçlendirerek Ons Altın ve Gümüş fiyatlarında hızlı sıçramalara yol açabilir.',
  },
];

export default async function EconomyCalendarPage() {
  const marketData = await getMarketData();
  const { items, updateDateLong } = marketData;
  const gram = items.find((i) => i.slug === 'gram-altin');
  const ons = items.find((i) => i.slug === 'altin-ons');
  const dolar = items.find((i) => i.slug === 'dolar');
  const euro = items.find((i) => i.slug === 'euro');

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Ekonomi Takvimi', item: `${siteUrl}/ekonomi-takvimi` },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/makaleler" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Ekonomi Takvimi</span>
          </nav>

          <div className="card" style={{ padding: '22px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>MAKRO TAKVİM &amp; PİYASA ETKİSİ</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              Altın ve Döviz Piyasası Ekonomi Takvimi Rehberi
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65, maxWidth: 820 }}>
              {updateDateLong} itibarıyla anlık gram altın ({gram ? formatAssetPrice(gram.priceSelling, gram) : 'canlı'}) ve ons hareketlerini en çok etkileyen periyodik makroekonomik veri takvimi.
            </p>
          </div>

          <div className="summary-grid">
            {[gram, ons, dolar, euro]
              .filter((x): x is NonNullable<typeof x> => Boolean(x))
              .map((item) => (
                <PriceCard key={item.slug} item={item} />
              ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 16 }}>
            {MACRO_EVENTS.map((ev) => (
              <article key={ev.title} className="card" style={{ padding: '18px 20px', display: 'grid', gap: 8 }}>
                <span className="badge-gold" style={{ width: 'fit-content' }}>{ev.schedule}</span>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{ev.title}</h2>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-dark)' }}>Etkilediği Alan: {ev.impact}</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{ev.effect}</p>
              </article>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
