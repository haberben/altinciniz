import { getMarketData } from '@/lib/api';
import { SEO_GUIDES } from '@/lib/guides';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Link from 'next/link';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Altın Rehberi & Ekonomi Makaleleri (2026) | Altıncınız',
  description:
    'Gram altın nasıl hesaplanır, çeyrek altın kaç gram, banka mı fiziki altın mı avantajlı, sahte altın nasıl anlaşılır? Altın yatırımcıları için kapsamlı bilgi merkezi.',
  alternates: { canonical: '/makaleler' },
  openGraph: {
    title: 'Altın Rehberi & Ekonomi Makaleleri | Altıncınız',
    description: 'Altın hesaplama formülleri, piyasa analizleri ve güvenli altın yatırımı rehberleri.',
    url: 'https://altinciniz.com/makaleler',
  },
};

export default async function ArticlesHubPage() {
  const marketData = await getMarketData();
  const guides = Object.values(SEO_GUIDES);
  const categories = ['Fiyat Analizleri', 'Hesaplama & Yatırım', 'Altın Çeşitleri & Güvenlik'] as const;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Makaleler & Rehber', item: `${siteUrl}/makaleler` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Altıncınız Altın ve Piyasa Rehberi',
        url: `${siteUrl}/makaleler`,
        hasPart: guides.map((g) => ({
          '@type': 'Article',
          headline: g.title,
          url: `${siteUrl}/altin/${g.slug}`,
        })),
      },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/makaleler" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Makaleler &amp; Rehber</span>
          </nav>

          <div className="card" style={{ padding: '24px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>BİLGİ MERKEZİ</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              Altın Yatırımı, Hesaplama ve Piyasa Rehberleri
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, maxWidth: 820 }}>
              Gram altın hesaplama formüllerinden banka makas yönetimine, 22 ayar bilezik işçiliğinden sahte altın kontrolüne kadar tüm yatırımcı rehberlerini tek noktadan inceleyin.
            </p>
          </div>

          {categories.map((cat) => {
            const catGuides = guides.filter((g) => g.category === cat);
            return (
              <section key={cat} style={{ display: 'grid', gap: 12 }}>
                <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{cat}</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 14 }}>
                  {catGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/altin/${g.slug}`}
                      prefetch={false}
                      className="card hover-card"
                      style={{ padding: 18, textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 8, transition: 'box-shadow 0.2s, transform 0.2s' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span className="badge-gold">{g.badge}</span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{g.readingTime}</span>
                      </div>
                      <h3 style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-primary)', margin: 0, lineHeight: 1.35 }}>
                        {g.title}
                      </h3>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                        {g.description}
                      </p>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-dark)', marginTop: 'auto', paddingTop: 4 }}>
                        Rehberi Oku →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
