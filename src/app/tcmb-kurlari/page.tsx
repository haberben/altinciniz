import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TcmbTable from '@/components/TcmbTable';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'TCMB Merkez Bankası Resmi Günlük Döviz Kurları (Bugün)',
  description:
    'T.C. Merkez Bankası (TCMB) resmi günlük Dolar, Euro, Sterlin, İsviçre Frangı döviz alış, döviz satış, efektif alış ve efektif satış kurları.',
  alternates: { canonical: '/tcmb-kurlari' },
};

export default async function TcmbRatesPage() {
  const marketData = await getMarketData();
  const { tcmbRates, tcmbDate } = marketData;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'TCMB Resmi Kurlar', item: `${siteUrl}/tcmb-kurlari` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Merkez Bankası (TCMB) günlük kurları saat kaçta güncellenir?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'TCMB gösterge niteliğindeki resmi kurları resmi tatiller hariç her iş günü saat 15:30’da yayımlanır ve bir sonraki iş gününe kadar geçerli olur.',
            },
          },
          {
            '@type': 'Question',
            name: 'TCMB Döviz Satış ile Efektif Satış arasındaki fark nedir?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Döviz kuru banka havalesi ve kaydi işlemleri ifade ederken, efektif kuru nakit (kağıt para / banknot) alış ve satış işlemlerini kapsar.',
            },
          },
        ],
      },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/tcmb-kurlari" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>TCMB Resmi Kurlar</span>
          </nav>

          <div className="card" style={{ padding: '22px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>T.C. MERKEZ BANKASI RESMİ VERİLERİ</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              TCMB Resmi Günlük Döviz ve Efektif Kurları
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65, maxWidth: 820 }}>
              Doğrudan Türkiye Cumhuriyet Merkez Bankası (TCMB) resmi XML bülteninden alınan döviz alış/satış ve efektif alış/satış kurları. Serbest piyasa kurları için{' '}
              <Link href="/dolar" style={{ color: 'var(--gold-dark)', fontWeight: 700 }}>Canlı Dolar</Link> ve{' '}
              <Link href="/euro" style={{ color: 'var(--gold-dark)', fontWeight: 700 }}>Canlı Euro</Link> sayfalarına göz atabilirsiniz.
            </p>
          </div>

          <TcmbTable rates={tcmbRates} tcmbDate={tcmbDate} />
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
