'use client';

import { useState, useMemo } from 'react';
import { useLiveMarket } from './LiveMarketContext';

export default function ZekatCalculator() {
  const { market } = useLiveMarket();
  const hasItem = market.items.find((i) => i.slug === 'has-altin') || market.items.find((i) => i.slug === 'gram-altin');
  const gramPrice = hasItem?.priceBuying ?? 6000;

  const [nisapStandard, setNisapStandard] = useState<number>(80.18);
  const [gram24, setGram24] = useState<string>('50');
  const [gram22, setGram22] = useState<string>('40');
  const [ceyrekCount, setCeyrekCount] = useState<string>('5');
  const [tamCount, setTamCount] = useState<string>('0');
  const [cumhuriyetCount, setCumhuriyetCount] = useState<string>('0');
  const [cashTL, setCashTL] = useState<string>('50000');

  const n = (v: string) => Math.max(0, parseFloat(v.replace(',', '.')) || 0);

  const calc = useMemo(() => {
    const pureGoldGrams =
      n(gram24) * 1.0 +
      n(gram22) * 0.916 +
      n(ceyrekCount) * 1.6065 +
      n(tamCount) * 6.426 +
      n(cumhuriyetCount) * 6.615;

    const goldValueTL = pureGoldGrams * gramPrice;
    const totalAssetsTL = goldValueTL + n(cashTL);
    const totalEquivalentGrams = gramPrice > 0 ? totalAssetsTL / gramPrice : 0;
    const nisapTL = nisapStandard * gramPrice;
    const isEligible = totalEquivalentGrams >= nisapStandard;
    const zekatTL = isEligible ? totalAssetsTL / 40 : 0;
    const zekatGrams = isEligible ? totalEquivalentGrams / 40 : 0;

    return {
      pureGoldGrams,
      goldValueTL,
      totalAssetsTL,
      totalEquivalentGrams,
      nisapTL,
      isEligible,
      zekatTL,
      zekatGrams,
    };
  }, [gram24, gram22, ceyrekCount, tamCount, cumhuriyetCount, cashTL, gramPrice, nisapStandard]);

  const fmtTRY = (v: number) =>
    new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(v);

  return (
    <section className="converter-wrap" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <h2 style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            Canlı Altın &amp; Nakit Zekat Hesaplayıcı (%2,5 / 1/40)
          </h2>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '3px 0 0' }}>
            Baz Alış Kuru (24 Ayar Has): <strong>{fmtTRY(gramPrice)} / gr</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            onClick={() => setNisapStandard(80.18)}
            className={`preset-btn${nisapStandard === 80.18 ? ' active' : ''}`}
          >
            80,18 gr (Diyanet)
          </button>
          <button
            type="button"
            onClick={() => setNisapStandard(85)}
            className={`preset-btn${nisapStandard === 85 ? ' active' : ''}`}
          >
            85 gr (Alternatif)
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 12 }}>
        <div>
          <label htmlFor="z-24" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>24 Ayar Gram Altın (gr)</label>
          <input id="z-24" type="number" min="0" step="any" value={gram24} onChange={(e) => setGram24(e.target.value)} />
        </div>
        <div>
          <label htmlFor="z-22" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>22 Ayar Bilezik (gr)</label>
          <input id="z-22" type="number" min="0" step="any" value={gram22} onChange={(e) => setGram22(e.target.value)} />
        </div>
        <div>
          <label htmlFor="z-ceyrek" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Çeyrek Altın (Adet)</label>
          <input id="z-ceyrek" type="number" min="0" step="1" value={ceyrekCount} onChange={(e) => setCeyrekCount(e.target.value)} />
        </div>
        <div>
          <label htmlFor="z-tam" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Tam Altın (Adet)</label>
          <input id="z-tam" type="number" min="0" step="1" value={tamCount} onChange={(e) => setTamCount(e.target.value)} />
        </div>
        <div>
          <label htmlFor="z-cum" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Cumhuriyet / Ata (Adet)</label>
          <input id="z-cum" type="number" min="0" step="1" value={cumhuriyetCount} onChange={(e) => setCumhuriyetCount(e.target.value)} />
        </div>
        <div>
          <label htmlFor="z-cash" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>Nakit / Mevduat / Döviz (₺)</label>
          <input id="z-cash" type="number" min="0" step="any" value={cashTL} onChange={(e) => setCashTL(e.target.value)} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 12 }}>
        <div style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-table-h)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Toplam Saf Has Karşılığı</div>
          <div style={{ fontSize: 18, fontWeight: 900, color: 'var(--text-primary)', marginTop: 4 }}>
            {calc.totalEquivalentGrams.toFixed(2)} gr Has
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            Toplam Varlık: {fmtTRY(calc.totalAssetsTL)}
          </div>
        </div>

        <div style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-table-h)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Güncel Nisap Sınırı ({nisapStandard} gr)</div>
          <div style={{ fontSize: 18, fontWeight: 900, color: 'var(--text-primary)', marginTop: 4 }}>
            {fmtTRY(calc.nisapTL)}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: calc.isEligible ? 'var(--up)' : 'var(--text-muted)', marginTop: 2 }}>
            {calc.isEligible ? '✓ Nisap miktarını geçiyor' : 'Nisap sınırının altında'}
          </div>
        </div>

        <div style={{ padding: '12px 14px', borderRadius: 10, background: calc.isEligible ? 'var(--gold-bg)' : 'var(--bg-table-h)', border: calc.isEligible ? '1px solid var(--gold-border)' : '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--gold-dark)', textTransform: 'uppercase' }}>Ödenecek Zekat Tutarı (1/40)</div>
          <div style={{ fontSize: 21, fontWeight: 900, color: 'var(--text-primary)', marginTop: 4 }}>
            {fmtTRY(calc.zekatTL)}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            Altın Olarak: {calc.zekatGrams.toFixed(2)} gr Has Altın
          </div>
        </div>
      </div>
    </section>
  );
}
