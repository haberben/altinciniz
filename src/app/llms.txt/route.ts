import { NextResponse } from 'next/server';
import { ASSET_SPECS } from '@/lib/assets';
import { SEO_GUIDES } from '@/lib/guides';
import { TURKISH_CITIES } from '@/lib/cities';

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://altinciniz.com';

  const lines = [
    '# Altıncınız — Canlı Altın, Döviz ve Banka Fiyat Platformu',
    '',
    '> Altıncınız.com, Kapalıçarşı, Kuyumcular Odası ve serbest piyasa canlı altın fiyatlarını, 12 Türk bankasının gram altın makas farklarını ve kapsamlı altın hesaplama araçlarını sunar.',
    '',
    '## Temel Sayfalar',
    `- [Canlı Piyasa Ana Sayfası](${siteUrl}/): Kapalıçarşı, serbest piyasa, banka makasları ve döviz kurları.`,
    `- [Canlı Altın Hesaplama Merkezi](${siteUrl}/hesaplama): İki yönlü çevirici, çoklu düğün/portföy sepeti, kâr-zarar ve ayar dönüştürücü.`,
    `- [Altın Zekat Hesaplama (80,18 gr Nisap)](${siteUrl}/zekat-hesaplama): Güncel has altın kuruyla 24/22 ayar altın ve nakit zekat hesabı.`,
    `- [Düzenli Altın Birikim Simülatörü](${siteUrl}/birikim-hesaplama): Aylık düzenli bütçe ile birikim gramaj simülasyonu.`,
    `- [Ekonomi Takvimi (Fed & TCMB)](${siteUrl}/ekonomi-takvimi): Faiz kararları ve enflasyon verilerinin altın fiyatlarına etkisi.`,
    `- [Ücretsiz Canlı Altın Widget](${siteUrl}/widget): Siteler ve bloglar için gömülebilir canlı fiyat kodu.`,
    `- [Altın Rehberleri ve Makaleler](${siteUrl}/makaleler): Yatırımcılar için altın hesaplama ve piyasa rehberleri.`,
    `- [TCMB Resmi Döviz Kurları](${siteUrl}/tcmb-kurlari): Türkiye Cumhuriyet Merkez Bankası günlük resmi alış, satış, efektif ve çapraz kurları.`,
    `- [Geçmiş Altın ve Getiri Kıyaslama](${siteUrl}/karsilastirma): Gram altın, çeyrek, gümüş, dolar ve euro tarihsel getiri ve başabaş makas analizi.`,
    `- [Tam Ekran Canlı Piyasa Panosu](${siteUrl}/ekran): Kuyumcu, ofis ve ekranlar için dikkat dağıtmayan tam ekran canlı fiyat tablosu.`,
    `- [Hakkımızda & Veri Metodolojisi](${siteUrl}/hakkimizda): Veri kaynakları ve güncelleme ilkeleri.`,
    `- [İletişim](${siteUrl}/iletisim): E-posta infoaltinciniz@gmail.com ve X https://x.com/altinciniz.`,
    '',
    '## Canlı Altın ve Döviz Fiyat Sayfaları',
    ...Object.values(ASSET_SPECS).map(
      (s) => `- [${s.name}](${siteUrl}/${s.slug}): ${s.seoLead}`
    ),
    '',
    '## Rehber ve Analiz Makaleleri',
    ...Object.values(SEO_GUIDES).map(
      (g) => `- [${g.title}](${siteUrl}/altin/${g.slug}): ${g.quickAnswer}`
    ),
    '',
    '## İl Bazlı Canlı Altın Fiyatları',
    ...Object.values(TURKISH_CITIES).map(
      (c) => `- [${c.name} Altın Fiyatları](${siteUrl}/sehir/${c.slug}): ${c.description}`
    ),
  ];

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
