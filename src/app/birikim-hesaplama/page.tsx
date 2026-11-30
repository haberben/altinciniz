import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SavingsSimulator from '@/components/SavingsSimulator';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Düzenli Altın Birikim Hesaplama Simülatörü (Aylık Gram Altın)',
  description:
    'Her ay düzenli bütçe ile kaç gram altın biriktirebileceğinizi canlı kurla hesaplayın. 6 ay, 1 yıl ve 3 yıl kademeli altın birikim simülatörü.',
  alternates: { canonical: '/birikim-hesaplama' },
};

export default async function SavingsPage() {
  const marketData = await getMarketData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Hesaplama', item: `${siteUrl}/hesaplama` },
      { '@type': 'ListItem', position: 3, name: 'Altın Birikim Simülatörü', item: `${siteUrl}/birikim-hesaplama` },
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
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Altın Birikim Simülatörü</span>
          </nav>

          <div>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Düzenli Altın Birikim Simülatörü
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
              Her ay düzenli birikim ayırarak ortalama maliyet (kademeli alım) yöntemiyle kaç gram altın biriktirebileceğinizi hesaplayın.
            </p>
          </div>

          <SavingsSimulator />
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
