import { getMarketData } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Canlı Altın Fiyatları Widget | Altıncınız',
  robots: { index: false, follow: true },
};

export default async function EmbedWidgetPage({ searchParams }: { searchParams: { theme?: string } }) {
  const { items, updateDate } = await getMarketData();
  const isDark = searchParams?.theme === 'navy';
  const list = ['gram-altin', 'ceyrek-altin', '22-ayar-bilezik', 'dolar', 'euro']
    .map((s) => items.find((i) => i.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const bg = isDark ? '#13233f' : '#ffffff';
  const textMain = isDark ? '#ffffff' : '#1b2f52';
  const textSub = isDark ? 'rgba(255,255,255,0.72)' : '#4a5568';
  const border = isDark ? 'rgba(255,255,255,0.14)' : '#e2e8f0';

  return (
    <div style={{ background: bg, color: textMain, border: `1px solid ${border}`, borderRadius: 12, overflow: 'hidden', fontFamily: 'inherit', maxWidth: 480, margin: '0 auto' }}>
      <div style={{ background: '#1b2f52', color: '#ffffff', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.02em' }}>
          <span style={{ color: '#FFD700' }}>ALTIN</span>CINIZ CANLI PİYASA
        </span>
        <span style={{ fontSize: 11, color: '#4ade80', fontWeight: 700 }}>● {updateDate}</span>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${border}`, fontSize: 10, textTransform: 'uppercase', color: textSub }}>
            <th style={{ textAlign: 'left', padding: '8px 12px' }}>Ürün</th>
            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Alış</th>
            <th style={{ textAlign: 'right', padding: '8px 12px' }}>Satış</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item) => (
            <tr key={item.slug} style={{ borderBottom: `1px solid ${border}` }}>
              <td style={{ padding: '9px 12px', fontWeight: 700 }}>{item.name}</td>
              <td style={{ padding: '9px 10px', textAlign: 'right', color: textSub }}>{formatAssetPrice(item.priceBuying, item)}</td>
              <td style={{ padding: '9px 12px', textAlign: 'right', fontWeight: 800, color: isDark ? '#FFD700' : textMain }}>{formatAssetPrice(item.priceSelling, item)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ padding: '8px 12px', textAlign: 'center', fontSize: 11, color: textSub }}>
        Anlık Veriler:{' '}
        <a href="https://altinciniz.com" target="_blank" rel="noopener noreferrer" style={{ color: isDark ? '#FCE782' : '#997815', fontWeight: 800, textDecoration: 'none' }}>
          Altıncınız – Canlı Altın Fiyatları
        </a>
      </div>
    </div>
  );
}
