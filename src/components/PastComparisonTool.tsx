'use client';

import { useState, useEffect, useMemo } from 'react';
import { useLiveMarket } from './LiveMarketContext';

type HistRange = '5d' | '1mo' | '3mo' | '6mo' | '1y';

interface CompItem {
  slug: string;
  label: string;
  unitLabel: string;
  pastPrice: number;
  currentBuy: number;
  currentSell: number;
}

const PERIODS: { key: HistRange; label: string }[] = [
  { key: '5d', label: '1 Hafta Önce' },
  { key: '1mo', label: '1 Ay Önce' },
  { key: '3mo', label: '3 Ay Önce' },
  { key: '6mo', label: '6 Ay Önce' },
  { key: '1y', label: '1 Yıl Önce' },
];

const COMPARE_SLUGS = [
  { slug: 'gram-altin', label: 'Gram Altın', unitLabel: 'gr' },
  { slug: 'ceyrek-altin', label: 'Çeyrek Altın', unitLabel: 'adet' },
  { slug: 'gumus', label: 'Gümüş Gram', unitLabel: 'gr' },
  { slug: 'dolar', label: 'Amerikan Doları', unitLabel: 'USD' },
  { slug: 'euro', label: 'Euro', unitLabel: 'EUR' },
];

export default function PastComparisonTool() {
  const { market } = useLiveMarket();
  const [range, setRange] = useState<HistRange>('1mo');
  const [budget, setBudget] = useState<string>('100000');
  const [pastMap, setPastMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Başabaş (Makas Kurtarma) Hesaplayıcı
  const [beSlug, setBeSlug] = useState('gram-altin');
  const [beBuyCost, setBeBuyCost] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all(
      COMPARE_SLUGS.map(async (c) => {
        try {
          const r = await fetch(`/api/history?slug=${c.slug}&range=${range}`);
          const j = await r.json();
          const firstPrice = j?.points?.[0]?.price || 0;
          return [c.slug, firstPrice] as const;
        } catch {
          return [c.slug, 0] as const;
        }
      })
    ).then((entries) => {
      if (!active) return;
      setPastMap(Object.fromEntries(entries));
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [range]);

  const numBudget = Math.max(0, parseFloat(budget.replace(',', '.')) || 0);
  const fmtTRY = (v: number) =>
    new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(v);

  const rows: (CompItem & { qty: number; nowValue: number; profit: number; pct: number })[] = useMemo(() => {
    return COMPARE_SLUGS.map((c) => {
      const live = market.items.find((i) => i.slug === c.slug);
      const pastPrice = pastMap[c.slug] || 0;
      const currentBuy = live?.priceBuying || 0;
      const currentSell = live?.priceSelling || 0;
      const qty = pastPrice > 0 ? numBudget / pastPrice : 0;
      const nowValue = qty * currentBuy;
      const profit = nowValue - numBudget;
      const pct = numBudget > 0 ? (profit / numBudget) * 100 : 0;
      return {
        ...c,
        pastPrice,
        currentBuy,
        currentSell,
        qty,
        nowValue,
        profit,
        pct,
      };
    }).sort((a, b) => b.nowValue - a.nowValue);
  }, [market.items, pastMap, numBudget]);

  // Başabaş verileri
  const beAsset = market.items.find((i) => i.slug === beSlug) || market.items[0];
  const beCustomCost = parseFloat(beBuyCost.replace(',', '.')) || (beAsset?.priceSelling ?? 0);
  const currentSpreadPct =
    beAsset && beAsset.priceBuying > 0
      ? ((beAsset.priceSelling - beAsset.priceBuying) / beAsset.priceBuying) * 100
      : 0;
  const breakEvenDeltaPct =
    beAsset && beAsset.priceBuying > 0
      ? ((beCustomCost - beAsset.priceBuying) / beAsset.priceBuying) * 100
      : 0;

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Geçmiş Getiri Kıyaslama */}
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="card-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <h2 className="card-header-title">Geçmişte Alsaydım Ne Olurdu? (Altın vs Döviz)</h2>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PERIODS.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setRange(p.key)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 6,
                  border: range === p.key ? '1px solid #FFD700' : '1px solid rgba(255,255,255,0.2)',
                  background: range === p.key ? 'rgba(255,200,0,0.18)' : 'rgba(255,255,255,0.06)',
                  color: range === p.key ? '#FCE782' : '#ffffff',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, background: 'var(--bg-table-h)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <label htmlFor="past-budget" style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
              Yatırılan Bütçe (₺):
            </label>
            <input
              id="past-budget"
              type="number"
              min="100"
              step="any"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              style={{ width: 150, padding: '7px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', fontWeight: 800, fontSize: 14 }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {[10000, 50000, 100000, 500000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setBudget(String(v))}
                className={`preset-btn${numBudget === v ? ' active' : ''}`}
              >
                {new Intl.NumberFormat('tr-TR').format(v)} ₺
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="price-table" aria-label="Geçmiş dönem altın ve döviz getiri karşılaştırması">
            <thead>
              <tr>
                <th style={{ textAlign: 'left', paddingLeft: 14 }}>Yatırım Aracı</th>
                <th className="hide-mobile" style={{ textAlign: 'right' }}>Dönem Başı Fiyat</th>
                <th className="hide-mobile" style={{ textAlign: 'right' }}>Alınan Miktar</th>
                <th style={{ textAlign: 'right' }}>Bugünkü Değer (Alış)</th>
                <th style={{ textAlign: 'right', paddingRight: 14 }}>Getiri</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)', fontSize: 13 }}>
                    Gerçek tarihsel piyasa verileri hesaplanıyor...
                  </td>
                </tr>
              ) : (
                rows.map((r, idx) => {
                  const isUp = r.profit >= 0;
                  return (
                    <tr key={r.slug}>
                      <td style={{ paddingLeft: 14 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span className="price-name">{r.label}</span>
                          {idx === 0 && r.pastPrice > 0 && <span className="badge-up">Dönem Lideri</span>}
                        </div>
                      </td>
                      <td className="hide-mobile" style={{ textAlign: 'right' }}>
                        <span className="price-buy">{r.pastPrice > 0 ? fmtTRY(r.pastPrice) : '—'}</span>
                      </td>
                      <td className="hide-mobile" style={{ textAlign: 'right' }}>
                        <span className="price-buy">{r.qty.toFixed(2)} {r.unitLabel}</span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <span className="price-sell">{r.pastPrice > 0 ? fmtTRY(r.nowValue) : '—'}</span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap', paddingRight: 14 }}>
                        {r.pastPrice > 0 ? (
                          <span className={isUp ? 'badge-up' : 'badge-down'}>
                            {isUp ? '+' : ''}{r.pct.toFixed(2)}% ({isUp ? '+' : ''}{fmtTRY(r.profit)})
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '10px 16px', background: 'var(--bg-table-h)', borderTop: '1px solid var(--border)', fontSize: 11.5, color: 'var(--text-muted)' }}>
          * Dönem başı fiyatları uluslararası spot/parite geçmişinden, bugünkü değer ise anlık Kapalıçarşı alış kurundan hesaplanır. Bilgilendirme amaçlıdır.
        </div>
      </section>

      {/* Başabaş / Makas Kurtarma Hesaplayıcı */}
      <section className="converter-wrap" style={{ display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Başabaş (Makas Kurtarma) Hesaplayıcı
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
          Bugün veya geçmişte aldığınız fiyattan sonra, makas farkını kapatıp kâra geçmeniz için alış kurunun yüzde kaç artması gerektiğini görün.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 12, alignItems: 'end' }}>
          <div>
            <label htmlFor="be-slug" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Varlık</label>
            <select
              id="be-slug"
              value={beSlug}
              onChange={(e) => {
                setBeSlug(e.target.value);
                setBeBuyCost('');
              }}
            >
              {market.items.filter((i) => i.unit === 'TRY').map((i) => (
                <option key={i.slug} value={i.slug}>{i.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="be-cost" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Alış Maliyetiniz (₺)</label>
            <input
              id="be-cost"
              type="number"
              min="0"
              step="any"
              placeholder={beAsset ? String(beAsset.priceSelling) : ''}
              value={beBuyCost}
              onChange={(e) => setBeBuyCost(e.target.value)}
            />
          </div>
          <div style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--gold-bg)', border: '1px solid var(--gold-border)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--gold-dark)', textTransform: 'uppercase' }}>
              Bugün Alsanız Makas Maliyeti
            </div>
            <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--text-primary)', marginTop: 3 }}>
              %{currentSpreadPct.toFixed(2)} artışta başabaş
            </div>
          </div>
          <div style={{ padding: '10px 14px', borderRadius: 8, background: breakEvenDeltaPct <= 0 ? 'var(--up-bg)' : 'var(--bg-table-h)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Maliyetinize Göre Durum
            </div>
            <div style={{ fontSize: 16, fontWeight: 900, color: breakEvenDeltaPct <= 0 ? 'var(--up)' : 'var(--text-primary)', marginTop: 3 }}>
              {breakEvenDeltaPct <= 0
                ? `✓ Kârdasınız (+%${Math.abs(breakEvenDeltaPct).toFixed(2)})`
                : `+%${breakEvenDeltaPct.toFixed(2)} artış gerekli`}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
