import { getMarketData } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import LiveHomeView from '@/components/LiveHomeView';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { items } = await getMarketData();
  const gramAltin = items.find((i) => i.slug === 'gram-altin');
  const gramStr = gramAltin ? formatAssetPrice(gramAltin.priceSelling, gramAltin) : '';

  return {
    title: {
      absolute: gramStr
        ? `ALTINCINIZ · Gram: ${gramStr} | Canlı Altın Fiyatları & Döviz`
        : 'ALTINCINIZ | Canlı Gram Altın, Çeyrek Altın ve Döviz Fiyatları',
    },
    description:
      'Anlık Kapalıçarşı ve serbest piyasa gram altın, çeyrek altın, yarım altın, tam altın, cumhuriyet altını, 22 ayar bilezik fiyatları, 12 banka makas karşılaştırması ve canlı altın hesaplama.',
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: gramStr
        ? `ALTINCINIZ · Gram Altın ${gramStr} – Canlı Piyasa`
        : 'Canlı Altın Fiyatları: Kapalıçarşı Gram Altın & Döviz | Altıncınız',
      description:
        'Gram altın, çeyrek altın, 22 ayar bilezik, banka makasları ve döviz kurları saniyeler içinde canlı güncellenir.',
    },
  };
}

export default async function Home() {
  const marketData = await getMarketData();
  const { items, updatedIso } = marketData;

  if (!items?.length) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
        Piyasa verileri şu anda yüklenemiyor. Lütfen birkaç saniye sonra sayfayı yenileyin.
      </main>
    );
  }

  const gramAltin = items.find((i) => i.slug === 'gram-altin');
  const ceyrek = items.find((i) => i.slug === 'ceyrek-altin');
  const bilezik22 = items.find((i) => i.slug === '22-ayar-bilezik');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const faqs = [
    {
      q: 'Bugün gram altın ne kadar?',
      a: `Anlık Kapalıçarşı verilerine göre gram altın alış fiyatı ${gramAltin ? formatAssetPrice(gramAltin.priceBuying, gramAltin) : 'canlı tablodan'}, satış fiyatı ise ${gramAltin ? formatAssetPrice(gramAltin.priceSelling, gramAltin) : 'güncel olarak'} seviyesindedir.`,
    },
    {
      q: 'Çeyrek altın kaç TL oldu?',
      a: `Bugün yeni tarihli çeyrek altın alış ${ceyrek ? formatAssetPrice(ceyrek.priceBuying, ceyrek) : 'güncel'}, satış ${ceyrek ? formatAssetPrice(ceyrek.priceSelling, ceyrek) : 'canlı'} fiyattan işlem görmektedir. Çeyrek altın 22 ayar olup 1,75 gram ağırlığındadır.`,
    },
    {
      q: '22 ayar bilezik gram fiyatı ne kadar?',
      a: `22 ayar bilezik (%91,6 saflık) anlık gram satış fiyatı ${bilezik22 ? formatAssetPrice(bilezik22.priceSelling, bilezik22) : 'tabloda yer aldığı şekildedir'}. Model işçiliğine göre vitrin fiyatı değişebilir.`,
    },
    {
      q: 'Has altın ile gram altın arasındaki fark nedir?',
      a: 'Has altın %99,5-%99,9 saflıkta ham 24 ayar altındır ve tüm kuyumcu fiyatlamalarının bazını oluşturur. Paketli gram altınlarda rafineri ve ambalaj maliyeti nedeniyle küçük fark bulunabilir.',
    },
    {
      q: 'Kapalıçarşı ve banka altın fiyatları neden farklıdır?',
      a: 'Kapalıçarşı fiziki arz-talep ve dar makasla çalışırken, bankalar dijital altın alım-satımında özellikle mesai saatleri dışında daha geniş makas aralığı uygulayabilir. Banka makas tablomuzdan en uygun kurumu kıyaslayabilirsiniz.',
    },
  ];

  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: 'Altın Fiyatları (Canlı) – Gram Altın, Çeyrek Altın Ne Kadar?',
        inLanguage: 'tr-TR',
        dateModified: updatedIso,
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'Dataset',
        name: 'Kapalıçarşı ve Serbest Piyasa Canlı Altın ve Döviz Verileri',
        description: 'Anlık gram altın, çeyrek altın, yarım, tam, cumhuriyet, 22 ayar bilezik, döviz kurları ve banka gram altın makasları.',
        url: siteUrl,
        creator: { '@id': `${siteUrl}/#organization` },
        temporalCoverage: updatedIso,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <SiteHeader activePath="/" />
      <main className="page-wrapper">
        <LiveHomeView />
      </main>
      <SiteFooter />
    </LiveMarketProvider>
  );
}
