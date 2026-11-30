'use client';

import Link from 'next/link';
import type { AssetItem } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';
import { useLiveMarket } from './LiveMarketContext';
import Ticker from './Ticker';
import { InstallAppButton } from './InstallAppPrompt';

interface Props {
  items?: AssetItem[];
  updateDate?: string;
  activePath?: string;
}

const NAV_LINKS = [
  { label: 'Canlı Piyasa', href: '/' },
  { label: 'Gram Altın', href: '/gram-altin' },
  { label: 'Çeyrek Altın', href: '/ceyrek-altin' },
  { label: '22 Ayar Bilezik', href: '/22-ayar-bilezik' },
  { label: 'Dolar', href: '/dolar' },
  { label: 'Euro', href: '/euro' },
  { label: 'TCMB Kurları', href: '/tcmb-kurlari' },
  { label: 'Kıyasla', href: '/karsilastirma' },
  { label: 'Hesaplama', href: '/hesaplama' },
  { label: 'Tam Ekran', href: '/ekran' },
  { label: 'Makaleler', href: '/makaleler' },
];

export default function SiteHeader({ items: propItems, updateDate, activePath = '/' }: Props) {
  const ctx = useLiveMarket(
    propItems
      ? { items: propItems, serbestItems: propItems, banks: [], bankUsd: [], bankEur: [], tcmbRates: [], updateDate: updateDate || '', updateDateLong: '', updatedIso: '', activeSource: '' }
      : undefined
  );
  const gramAltin = ctx.market.items.find((i) => i.slug === 'gram-altin');
  const isUp = (gramAltin?.changePercent ?? 0) >= 0;

  return (
    <header>
      <div className="site-brand-bar">
        <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingBottom: 10, gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: 'linear-gradient(135deg, #FFF29C 0%, #FFC800 50%, #D48800 100%)',
                  border: '2px solid #FFF8C9',
                  color: '#0B172E',
                  fontWeight: 900,
                  fontSize: 20,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 10px rgba(255,200,0,0.45)',
                }}
              >
                A
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12 }}>
                <span style={{ fontSize: 19, fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
                  <span style={{ color: '#FFD700' }}>ALTIN</span>CINIZ
                </span>
                <span className="hide-mobile" style={{ fontSize: 11, color: 'rgba(255,255,255,0.68)', fontWeight: 500 }}>
                  Kapalıçarşı &amp; Serbest Piyasa Anlık Veri
                </span>
              </span>
            </Link>

            {gramAltin && (
              <Link
                href="/gram-altin"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: 'rgba(255,200,0,0.14)',
                  border: '1px solid rgba(255,200,0,0.48)',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
                title="Canlı Gram Altın Fiyatı"
              >
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', flexShrink: 0 }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>Gram Altın:</span>
                <span style={{ fontSize: 13.5, fontWeight: 900, color: '#FFD700' }}>
                  {formatAssetPrice(gramAltin.priceSelling, gramAltin)}
                </span>
                {gramAltin.changePercent !== undefined && (
                  <span style={{ fontSize: 11, fontWeight: 800, color: isUp ? '#4ade80' : '#f87171' }}>
                    {isUp ? '▲' : '▼'}{Math.abs(gramAltin.changePercent).toFixed(2)}%
                  </span>
                )}
              </Link>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <InstallAppButton variant="header" />
            <Link
              href="/hesaplama"
              style={{
                background: 'linear-gradient(135deg, #FFC800 0%, #D4AF37 100%)',
                color: '#0B172E',
                padding: '6px 12px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 800,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Altın Hesaplama
            </Link>
          </div>
        </div>
      </div>

      <Ticker items={propItems} updateDate={updateDate} />

      <nav className="site-nav" aria-label="Ana gezinme">
        <div className="page-wrapper">
          <div style={{ display: 'flex', overflowX: 'auto' }} className="no-scrollbar">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activePath === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
