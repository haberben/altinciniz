'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Maximize2, Minimize2, ArrowLeft } from 'lucide-react';
import { useLiveMarket } from './LiveMarketContext';
import { formatAssetPrice } from '@/lib/assets';

export default function LiveBoardScreen() {
  const { market, isSyncing, refreshNow } = useLiveMarket();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);

    // Ekranın kararmasını önlemeye çalış (Wake Lock API)
    let wakeLock: { release: () => Promise<void> } | null = null;
    if ('wakeLock' in navigator) {
      (navigator as unknown as { wakeLock: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock
        .request('screen')
        .then((wl) => {
          wakeLock = wl;
        })
        .catch(() => {});
    }

    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen block
    }
  };

  const golds = market.items.filter((i) => i.type === 'gold');
  const currencies = market.items.filter((i) => i.type === 'currency');
  const metals = market.items.filter((i) => i.type === 'metal');

  return (
    <div style={{ minHeight: '100vh', background: '#0b172e', color: '#ffffff', padding: '18px 20px', display: 'grid', gap: 18, alignContent: 'start' }}>
      {/* Üst Pano Başlığı */}
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid rgba(255,200,0,0.28)', paddingBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.72)', textDecoration: 'none', fontSize: 13, fontWeight: 700, padding: '6px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.06)' }}>
            <ArrowLeft size={15} /> Siteye Dön
          </Link>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 9,
              background: 'linear-gradient(135deg, #FFF29C 0%, #FFC800 50%, #D48800 100%)',
              color: '#0B172E',
              fontWeight: 900,
              fontSize: 21,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            A
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 900, letterSpacing: '0.03em', margin: 0 }}>
              <span style={{ color: '#FFD700' }}>ALTIN</span>CINIZ CANLI PİYASA EKRANI
            </h1>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.68)' }}>
              {market.updateDateLong} · {market.activeSource}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={refreshNow}
            style={{
              background: 'rgba(22,163,74,0.18)',
              border: '1px solid rgba(74,222,128,0.45)',
              color: '#4ade80',
              borderRadius: 10,
              padding: '8px 14px',
              fontSize: 18,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              cursor: 'pointer',
            }}
          >
            ● {market.updateDate} {isSyncing ? '↻' : ''}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            style={{
              background: 'linear-gradient(135deg, #FFC800 0%, #D4AF37 100%)',
              color: '#0B172E',
              border: 'none',
              borderRadius: 10,
              padding: '10px 14px',
              fontSize: 13,
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            {isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran Yap'}
          </button>
        </div>
      </header>

      {/* Pano Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 18 }}>
        {/* Altınlar */}
        <section style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,200,0,0.25)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', background: 'rgba(255,200,0,0.14)', fontSize: 14, fontWeight: 900, color: '#FFD700', letterSpacing: '0.06em' }}>
            KAPALIÇARŞI ALTIN FİYATLARI
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 16 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', fontSize: 11, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase' }}>
                <th style={{ textAlign: 'left', padding: '10px 14px' }}>Ürün</th>
                <th style={{ textAlign: 'right', padding: '10px 12px' }}>Alış</th>
                <th style={{ textAlign: 'right', padding: '10px 14px' }}>Satış</th>
                <th style={{ textAlign: 'right', padding: '10px 14px' }}>%</th>
              </tr>
            </thead>
            <tbody>
              {golds.map((item) => {
                const up = (item.changePercent ?? 0) >= 0;
                return (
                  <tr key={item.slug} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <td style={{ padding: '11px 14px', fontWeight: 700 }}>{item.name}</td>
                    <td style={{ padding: '11px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.78)' }}>{formatAssetPrice(item.priceBuying, item)}</td>
                    <td style={{ padding: '11px 14px', textAlign: 'right', fontWeight: 900, color: '#FFD700', fontSize: 18 }}>{formatAssetPrice(item.priceSelling, item)}</td>
                    <td style={{ padding: '11px 14px', textAlign: 'right', fontWeight: 800, fontSize: 13, color: item.changePercent === undefined ? 'rgba(255,255,255,0.4)' : up ? '#4ade80' : '#f87171' }}>
                      {item.changePercent === undefined ? '—' : `${up ? '▲' : '▼'} ${Math.abs(item.changePercent).toFixed(2)}%`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Döviz & Değerli Madenler + TCMB */}
        <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <section style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.07)', fontSize: 14, fontWeight: 900, color: '#ffffff', letterSpacing: '0.06em' }}>
              DÖVİZ KURLARI &amp; DEĞERLİ MADENLER
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 16 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', fontSize: 11, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase' }}>
                  <th style={{ textAlign: 'left', padding: '10px 14px' }}>Birim</th>
                  <th style={{ textAlign: 'right', padding: '10px 12px' }}>Alış</th>
                  <th style={{ textAlign: 'right', padding: '10px 14px' }}>Satış</th>
                </tr>
              </thead>
              <tbody>
                {[...currencies, ...metals].map((item) => (
                  <tr key={item.slug} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 700 }}>{item.name}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', color: 'rgba(255,255,255,0.78)' }}>{formatAssetPrice(item.priceBuying, item)}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 900, color: '#FCE782', fontSize: 17 }}>{formatAssetPrice(item.priceSelling, item)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {market.tcmbRates.length > 0 && (
            <section style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 14, overflow: 'hidden' }}>
              <div style={{ padding: '10px 16px', background: 'rgba(255,255,255,0.07)', fontSize: 13, fontWeight: 800, color: '#FCE782' }}>
                TCMB RESMİ KURLAR ({market.tcmbDate || 'GÜNCEL'})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, padding: 12 }}>
                {market.tcmbRates.slice(0, 4).map((r) => (
                  <div key={r.code} style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>{r.code} ({r.name})</div>
                    <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3 }}>Satış: {r.forexSelling.toFixed(4)} ₺</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <footer style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.55)', paddingTop: 6 }}>
        altinciniz.com — Canlı Kuyumcu &amp; Ofis Ekran Modu · Bilgilendirme amaçlıdır
      </footer>
    </div>
  );
}
