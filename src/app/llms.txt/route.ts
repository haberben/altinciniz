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
    `- [Altın Rehberleri ve Makaleler](${siteUrl}/makaleler): Yatırımcılar için altın hesaplama ve piyasa rehberleri.`,
    `- [Yatırımcı Soru-Cevap ve Piyasa Nabzı](${siteUrl}/topluluk): Sık sorulan yatırımcı soruları ve anket.`,
    `- [Hakkımızda & Veri Metodolojisi](${siteUrl}/hakkimizda): Veri kaynakları ve güncelleme ilkeleri.`,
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
