import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Link from 'next/link';
import type { Metadata } from 'next';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'İletişim ve Geri Bildirim',
  description: 'Altıncınız iletişim kanalları: infoaltinciniz@gmail.com ve X (@altinciniz) üzerinden veri bildirimi ve iş birliği talepleri.',
  alternates: { canonical: '/iletisim' },
};

export default async function ContactPage() {
  const marketData = await getMarketData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'İletişim', item: `${siteUrl}/iletisim` },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={15000}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SiteHeader activePath="/iletisim" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>İletişim</span>
          </nav>

          <article className="seo-section" style={{ display: 'grid', gap: 16 }}>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>
              İletişim ve Kurumsal Kanallar
            </h1>
            <p>
              Altıncınız platformunda yer alan canlı piyasa tabloları, hesaplama araçları, reklam/iş birliği talepleri veya veri düzeltme bildirimleriniz için resmi iletişim kanallarımızdan bize doğrudan ulaşabilirsiniz.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16 }}>
              <div style={{ padding: 18, background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 10, display: 'grid', gap: 8 }}>
                <h2 style={{ fontSize: 15, margin: 0 }}>Resmi E-Posta Adresi</h2>
                <p style={{ margin: 0, fontSize: 13.5 }}>
                  Öneri, hata bildirimi ve iş birlikleri için:
                </p>
                <a
                  href="mailto:infoaltinciniz@gmail.com"
                  style={{ fontSize: 15, fontWeight: 800, color: 'var(--gold-dark)', textDecoration: 'none', wordBreak: 'break-all' }}
                >
                  infoaltinciniz@gmail.com
                </a>
              </div>

              <div style={{ padding: 18, background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 10, display: 'grid', gap: 8 }}>
                <h2 style={{ fontSize: 15, margin: 0 }}>Resmi X (Twitter) Hesabı</h2>
                <p style={{ margin: 0, fontSize: 13.5 }}>
                  Günlük piyasa özetleri ve anlık duyurular için:
                </p>
                <a
                  href="https://x.com/altinciniz"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 15, fontWeight: 800, color: 'var(--gold-dark)', textDecoration: 'none' }}
                >
                  x.com/altinciniz (@altinciniz) ↗
                </a>
              </div>

              <div style={{ padding: 18, background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 10, display: 'grid', gap: 8 }}>
                <h2 style={{ fontSize: 15, margin: 0 }}>Editoryal &amp; Sorumluluk</h2>
                <p style={{ margin: 0, fontSize: 13.5 }}>
                  Altıncınız bir finansal veri ekranıdır; doğrudan altın alım-satımı, aracılık veya bireysel portföy danışmanlığı hizmeti vermemektedir.
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
