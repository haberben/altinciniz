import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PastComparisonTool from '@/components/PastComparisonTool';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Geçmişte Altın Alsaydım Ne Olurdu? (Altın vs Dolar vs Euro Getiri)',
  description:
    '1 hafta, 1 ay, 3 ay, 6 ay ve 1 yıl önce 100.000 TL ile Gram Altın, Çeyrek Altın, Gümüş, Dolar veya Euro alsaydınız bugün kaç TL olurdu? Gerçek piyasa verileriyle karşılaştırın.',
  alternates: { canonical: '/karsilastirma' },
};

export default async function PastComparisonPage() {
  const marketData = await getMarketData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Geçmiş Getiri Karşılaştırma', item: `${siteUrl}/karsilastirma` },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/karsilastirma" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Geçmiş Altın &amp; Döviz Karşılaştırma</span>
          </nav>

          <div>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Geçmişte Bugün Altın Alsaydım Ne Olurdu?
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
              Gerçek tarihsel kurlar ile Gram Altın, Çeyrek Altın, Gümüş, Dolar ve Euro getirilerini yan yana kıyaslayın; makas kurtarma başabaş noktanızı hesaplayın.
            </p>
          </div>

          <PastComparisonTool />
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
