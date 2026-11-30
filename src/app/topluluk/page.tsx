import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CommunityForum, { type QAThread } from '@/components/CommunityForum';
import Link from 'next/link';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Altın Yatırımcı Soru-Cevap & Piyasa Nabzı | Altıncınız',
  description:
    'Altın yatırımcılarının en çok sorduğu sorular: Banka mı kuyumcu mu, 24 ayar gram mı 22 ayar bilezik mi, eski çeyrek mi yeni çeyrek mi, makas saatleri ve piyasa nabzı.',
  alternates: { canonical: '/topluluk' },
};

const THREADS: QAThread[] = [
  {
    id: 'banka-vs-kuyumcu',
    category: 'Alım Stratejisi',
    question: 'Bankadan mı yoksa Kapalıçarşı / kuyumcudan mı altın almak daha kârlı?',
    answer:
      'Yüksek tutarlı ve orta-uzun vadeli fiziki alımlarda Kapalıçarşı paketli 24 ayar gram veya Darphane sikkesi (Ata/Cumhuriyet) genellikle daha dar makas sunar. Küçük küsüratlı (ör. 0,5 gr) ve çalınma riski olmadan dijital birikim içinse hafta içi 10:00-16:30 mesai saatlerinde dar makaslı bankalar avantajlı olabilir.',
    relatedHref: '/#bankalar',
    relatedLabel: 'Canlı Banka Makaslarını Gör',
  },
  {
    id: 'gram-vs-bilezik',
    category: 'Ürün Karşılaştırma',
    question: 'Yatırım için 24 ayar gram altın mı yoksa 22 ayar işçiliksiz bilezik mi alınmalı?',
    answer:
      'Sadece yatırım ve hızlı nakde çevirme amacı varsa işçilik maliyeti bulunmayan 24 ayar has gram altın en verimli seçenektir. Takı olarak da kullanılmak isteniyorsa işçiliği en düşük olan Adana burması veya klasik düz 22 ayar bilezik tercih edilebilir.',
    relatedHref: '/22-ayar-bilezik',
    relatedLabel: '22 Ayar Bilezik Canlı Fiyatı',
  },
  {
    id: 'eski-vs-yeni-ceyrek',
    category: 'Sarrafiye',
    question: 'Çeyrek altın alırken eski tarihli mi yeni tarihli mi tercih etmeliyim?',
    answer:
      'Eski ve yeni çeyrek altının brüt ağırlığı (1,75 gr) ve saflığı (22 ayar / 1,6065 gr saf altın) birebir aynıdır. Düğün hediyesi olarak yeni tarihli tercih edilse de kendi birikiminiz için alırken daha uygun fiyatlı olan eski tarihli çeyrek daha mantıklıdır.',
    relatedHref: '/ceyrek-eski',
    relatedLabel: 'Eski Çeyrek Fiyatına Bak',
  },
  {
    id: 'hafta-sonu-makas',
    category: 'Zamanlama',
    question: 'Akşam ve hafta sonu altın alım-satım makası neden açılır?',
    answer:
      'Küresel emtia borsaları Cuma gece yarısından Pazar gecesine kadar kapalı kaldığı için hafta sonu spot fiyat belirsizliği artar. Bankalar ve dijital platformlar kur riskinden korunmak adına bu saatlerde alış-satış makasını genişletir.',
    relatedHref: '/altin/altin-makas-araligi-nedir',
    relatedLabel: 'Makas Rehberini Oku',
  },
  {
    id: 'cumhuriyet-vs-tam',
    category: 'Sarrafiye',
    question: 'Cumhuriyet altını neden Tam altından daha pahalıdır?',
    answer:
      'Ziynet Tam altın brüt 7,00 gram ağırlığındayken, Cumhuriyet Meskuk (Ata) altını 7,216 gram ağırlığındadır. Aradaki 0,216 gram ekstra saf altın farkı Cumhuriyet altınının değerini daima yukarı taşır.',
    relatedHref: '/cumhuriyet-altini',
    relatedLabel: 'Cumhuriyet Altını Canlı Fiyat',
  },
  {
    id: 'gumus-mu-altin-mi',
    category: 'Değerli Madenler',
    question: 'Gümüş yatırımı altının yerini tutar mı, riski nedir?',
    answer:
      'Gümüş hem sanayi metali hem değerli maden olduğu için yükseliş ve düşüş yüzdeleri altına göre daha serttir. Ayrıca gümüşte fiziki alım makası altına göre daha yüksek olabildiği için Altın/Gümüş rasyosu (XAU/XAG) takip edilerek kademeli hareket etmek önerilir.',
    relatedHref: '/gumus',
    relatedLabel: 'Canlı Gümüş Fiyatını Gör',
  },
];

export default async function CommunityPage() {
  const marketData = await getMarketData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Soru-Cevap & Piyasa Nabzı', item: `${siteUrl}/topluluk` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: THREADS.map((t) => ({
          '@type': 'Question',
          name: t.question,
          acceptedAnswer: { '@type': 'Answer', text: t.answer },
        })),
      },
    ],
  };

  return (
    <LiveMarketProvider initialData={marketData}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <SiteHeader activePath="/topluluk" />

      <main className="page-wrapper">
        <div className="page-content animate-in">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana Sayfa</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Soru-Cevap &amp; Piyasa Nabzı</span>
          </nav>

          <div className="card" style={{ padding: '24px' }}>
            <span className="badge-gold" style={{ marginBottom: 10 }}>TOPLULUK &amp; SORU-CEVAP</span>
            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>
              Altın Yatırımcısı Soru-Cevap ve Piyasa Nabzı
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, maxWidth: 820 }}>
              Kuyumcu ve banka altın alım-satımında en çok merak edilen pratik sorulara net cevaplar ve güncel piyasa yön anketi.
            </p>
          </div>

          <CommunityForum threads={THREADS} />
        </div>
      </main>

      <SiteFooter />
    </LiveMarketProvider>
  );
}
