import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WidgetBuilder from '@/components/WidgetBuilder';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Sitene Canlı Altın Fiyatları Ekle (Ücretsiz Widget Kodu)',
  description:
    'Web sitenize, blogunuza veya haber portalınıza ücretsiz canlı gram altın, çeyrek altın ve döviz fiyatları widget kodu ekleyin.',
  alternates: { canonical: '/widget' },
};

export default async function WidgetPage() {
  const marketData = await getMarketData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Sitene Ekle (Widget)', item: `${siteUrl}/widget` },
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
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Sitene Canlı Altın Kodu Ekle</span>
          </nav>

          <div className="card" style={{ padding: '22px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>ÜCRETSİZ WEBMASTER ARACI</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              Sitenize Ücretsiz Canlı Altın ve Döviz Fiyatları Ekleyin
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65, maxWidth: 820 }}>
              Haber sitenizde, yerel portalınızda veya kişisel blogunuzda ziyaretçilerinize anlık Gram Altın, Çeyrek Altın, Dolar ve Euro fiyatlarını sunmak için aşağıdaki HTML kodunu sitenize ekleyebilirsiniz.
            </p>
          </div>

          <WidgetBuilder />
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
