'use client';

import { useState, useMemo } from 'react';
import { useLiveMarket } from './LiveMarketContext';

export default function SavingsSimulator() {
  const { market } = useLiveMarket();
  const gram = market.items.find((i) => i.slug === 'gram-altin');
  const currentGramSell = gram?.priceSelling ?? 6100;
  const currentGramBuy = gram?.priceBuying ?? 6000;

  const [monthlyTL, setMonthlyTL] = useState<string>('10000');
  const [months, setMonths] = useState<number>(12);

  const budget = Math.max(0, parseFloat(monthlyTL.replace(',', '.')) || 0);
  const monthlyGrams = currentGramSell > 0 ? budget / currentGramSell : 0;
  const totalGramsAtCurrentPrice = monthlyGrams * months;
  const totalInvestedTL = budget * months;

  const scenarios = useMemo(
    () => [
      { label: 'Sabit Fiyat Senaryosu (%0)', factor: 1.0 },
      { label: 'Ilımlı Artış (+%15)', factor: 1.15 },
      { label: 'Güçlü Trend (+%30)', factor: 1.3 },
    ],
    []
  );

  const fmtTRY = (v: number) =>
    new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(v);

  return (
    <section className="converter-wrap" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <h2 style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Düzenli Altın Birikim Simülatörü (Kademeli Alım)
        </h2>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[6, 12, 24, 36, 60].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMonths(m)}
              className={`preset-btn${months === m ? ' active' : ''}`}
            >
              {m} Ay
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 12, alignItems: 'end' }}>
        <div>
          <label htmlFor="sav-tl" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
            Aylık Ayıracağınız Tutar (₺)
          </label>
          <input id="sav-tl" type="number" min="0" step="any" value={monthlyTL} onChange={(e) => setMonthlyTL(e.target.value)} />
        </div>

        <div style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--bg-table-h)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Bugünkü Kurla Aylık Alım</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', marginTop: 3 }}>
            {monthlyGrams.toFixed(2)} Gram / Ay
          </div>
        </div>

        <div style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--gold-bg)', border: '1px solid var(--gold-border)' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--gold-dark)', textTransform: 'uppercase' }}>{months} Ay Sonunda Tahmini Gram</div>
          <div style={{ fontSize: 19, fontWeight: 900, color: 'var(--text-primary)', marginTop: 3 }}>
            {totalGramsAtCurrentPrice.toFixed(2)} Gram
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="price-table" aria-label="Birikim senaryo tablosu">
          <thead>
            <tr>
              <th style={{ textAlign: 'left', paddingLeft: 14 }}>Senaryo (Tahmini)</th>
              <th style={{ textAlign: 'right' }}>Toplam Yatırılan</th>
              <th style={{ textAlign: 'right', paddingRight: 14 }}>Bozdurma Değer Karşılığı</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((s) => (
              <tr key={s.label}>
                <td style={{ paddingLeft: 14 }}><span className="price-name">{s.label}</span></td>
                <td style={{ textAlign: 'right' }}><span className="price-buy">{fmtTRY(totalInvestedTL)}</span></td>
                <td style={{ textAlign: 'right', paddingRight: 14 }}>
                  <span className="price-sell">{fmtTRY(totalGramsAtCurrentPrice * currentGramBuy * s.factor)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0 }}>
        * Senaryolar yalnızca matematiksel örnektir; geçmiş performans veya varsayımlar gelecek getiriyi garanti etmez.
      </p>
    </section>
  );
}
