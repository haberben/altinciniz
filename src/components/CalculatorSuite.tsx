'use client';

import { useState, useMemo, useId } from 'react';
import { useLiveMarket } from './LiveMarketContext';
import type { AssetItem } from '@/lib/api';

type CalcTab = 'cevirici' | 'sepet' | 'karzarar' | 'ayar';

interface BasketRow {
  id: number;
  slug: string;
  qty: number;
}

const PRESETS = [1, 5, 10, 20, 50, 100];
const TL_PRESETS = [10000, 25000, 50000, 100000, 250000, 500000];

export default function CalculatorSuite({ initialItems, defaultSlug = 'gram-altin' }: { initialItems?: AssetItem[]; defaultSlug?: string }) {
  const ctx = useLiveMarket(
    initialItems
      ? { items: initialItems, serbestItems: initialItems, banks: [], bankUsd: [], bankEur: [], tcmbRates: [], updateDate: '', updateDateLong: '', updatedIso: '', activeSource: '' }
      : undefined
  );
  const items = useMemo(() => ctx.market.items.filter((i) => i.unit === 'TRY'), [ctx.market.items]);

  const [tab, setTab] = useState<CalcTab>('cevirici');
  const [direction, setDirection] = useState<'asset_to_tl' | 'tl_to_asset'>('asset_to_tl');
  const [amount, setAmount] = useState<string>('10');
  const [tlBudget, setTlBudget] = useState<string>('50000');
  const [selectedSlug, setSelectedSlug] = useState<string>(
    items.some((i) => i.slug === defaultSlug) ? defaultSlug : items[0]?.slug || 'gram-altin'
  );

  // Sepet state
  const [basket, setBasket] = useState<BasketRow[]>([
    { id: 1, slug: 'gram-altin', qty: 5 },
    { id: 2, slug: 'ceyrek-altin', qty: 3 },
  ]);
  const [newBasketSlug, setNewBasketSlug] = useState<string>('22-ayar-bilezik');
  const [newBasketQty, setNewBasketQty] = useState<string>('10');

  // Kâr/Zarar state
  const [kzSlug, setKzSlug] = useState<string>('gram-altin');
  const [kzQty, setKzQty] = useState<string>('10');
  const [kzBuyPrice, setKzBuyPrice] = useState<string>('4500');

  // Ayar dönüştürücü state
  const [ayarGram, setAyarGram] = useState<string>('20');
  const [ayarKarat, setAyarKarat] = useState<number>(0.916); // 22 Ayar

  const idAmount = useId();
  const idSelect = useId();

  const fmtTRY = (v: number) =>
    new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(v);

  const selectedAsset = useMemo(
    () => items.find((i) => i.slug === selectedSlug) ?? items[0],
    [items, selectedSlug]
  );

  const numAmount = Math.max(0, parseFloat(amount.replace(',', '.')) || 0);
  const numBudget = Math.max(0, parseFloat(tlBudget.replace(',', '.')) || 0);

  const tlToQtyBuyable = selectedAsset && selectedAsset.priceSelling > 0 ? numBudget / selectedAsset.priceSelling : 0;

  // Sepet hesapları
  const basketTotals = useMemo(() => {
    let buyTotal = 0;
    let sellTotal = 0;
    for (const row of basket) {
      const a = items.find((i) => i.slug === row.slug);
      if (!a) continue;
      buyTotal += a.priceBuying * row.qty;
      sellTotal += a.priceSelling * row.qty;
    }
    return { buyTotal, sellTotal };
  }, [basket, items]);

  // Kâr / Zarar hesapları
  const kzAsset = items.find((i) => i.slug === kzSlug) ?? items[0];
  const numKzQty = Math.max(0, parseFloat(kzQty.replace(',', '.')) || 0);
  const numKzBuy = Math.max(0, parseFloat(kzBuyPrice.replace(',', '.')) || 0);
  const kzCost = numKzQty * numKzBuy;
  const kzCurrentValue = kzAsset ? numKzQty * kzAsset.priceBuying : 0;
  const kzDiff = kzCurrentValue - kzCost;
  const kzPct = kzCost > 0 ? (kzDiff / kzCost) * 100 : 0;

  // Ayar dönüştürücü
  const hasGoldItem = items.find((i) => i.slug === 'has-altin') || items.find((i) => i.slug === 'gram-altin');
  const numAyarGram = Math.max(0, parseFloat(ayarGram.replace(',', '.')) || 0);
  const pureHasGrams = numAyarGram * ayarKarat;
  const ayarValueBuy = hasGoldItem ? pureHasGrams * hasGoldItem.priceBuying : 0;
  const ayarValueSell = hasGoldItem ? pureHasGrams * hasGoldItem.priceSelling : 0;

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div className="tab-list">
        {[
          { key: 'cevirici', label: 'Altın ↔ TL Çevirici' },
          { key: 'sepet', label: 'Düğün & Portföy Sepeti' },
          { key: 'karzarar', label: 'Kâr / Zarar Hesapla' },
          { key: 'ayar', label: '24/22/18/14 Ayar' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key as CalcTab)}
            className={`tab-btn${tab === t.key ? ' active' : ''}`}
          >
            {t.label}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', padding: '8px 16px' }}>
          <span className="live-badge">Canlı · {ctx.market.updateDate}</span>
        </div>
      </div>

      <div className="converter-wrap" style={{ border: 'none', borderRadius: 0, boxShadow: 'none' }}>
        {tab === 'cevirici' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setDirection('asset_to_tl')}
                  className={`preset-btn${direction === 'asset_to_tl' ? ' active' : ''}`}
                  style={{ padding: '7px 12px' }}
                >
                  Altın / Döviz → TL
                </button>
                <button
                  type="button"
                  onClick={() => setDirection('tl_to_asset')}
                  className={`preset-btn${direction === 'tl_to_asset' ? ' active' : ''}`}
                  style={{ padding: '7px 12px' }}
                >
                  TL Bütçe → Kaç Adet/Gram?
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(direction === 'asset_to_tl' ? PRESETS : TL_PRESETS).map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => (direction === 'asset_to_tl' ? setAmount(String(val)) : setTlBudget(String(val)))}
                    className={`preset-btn${(direction === 'asset_to_tl' ? numAmount : numBudget) === val ? ' active' : ''}`}
                  >
                    {new Intl.NumberFormat('tr-TR').format(val)}
                    {direction === 'tl_to_asset' ? ' ₺' : ''}
                  </button>
                ))}
              </div>
            </div>

            {direction === 'asset_to_tl' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: 12, alignItems: 'end' }}>
                <div>
                  <label htmlFor={idAmount} style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Miktar (Gram / Adet)
                  </label>
                  <input id={idAmount} type="number" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </div>

                <div>
                  <label htmlFor={idSelect} style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Varlık Seçin
                  </label>
                  <select id={idSelect} value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value)}>
                    <optgroup label="Altın">
                      {items.filter((i) => i.type === 'gold').map((g) => (
                        <option key={g.slug} value={g.slug}>{g.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Döviz">
                      {items.filter((i) => i.type === 'currency').map((c) => (
                        <option key={c.slug} value={c.slug}>{c.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Değerli Madenler">
                      {items.filter((i) => i.type === 'metal').map((m) => (
                        <option key={m.slug} value={m.slug}>{m.name}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div style={{ background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 3 }}>
                    Bozdurma (Alış) Tutarı
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-secondary)' }}>
                    {fmtTRY(selectedAsset ? numAmount * selectedAsset.priceBuying : 0)}
                  </div>
                </div>

                <div style={{ background: 'var(--gold-bg)', border: '1px solid var(--gold-border)', borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--gold-dark)', textTransform: 'uppercase', marginBottom: 3 }}>
                    Satın Alma (Satış) Tutarı
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 900, color: 'var(--text-primary)' }}>
                    {fmtTRY(selectedAsset ? numAmount * selectedAsset.priceSelling : 0)}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 12, alignItems: 'end' }}>
                <div>
                  <label htmlFor="tl-budget-input" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Elindeki Bütçe (TL)
                  </label>
                  <input id="tl-budget-input" type="number" min="0" step="any" value={tlBudget} onChange={(e) => setTlBudget(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="tl-target-select" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Alınacak Varlık
                  </label>
                  <select id="tl-target-select" value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value)}>
                    {items.map((g) => (
                      <option key={g.slug} value={g.slug}>{g.name}</option>
                    ))}
                  </select>
                </div>

                <div style={{ background: 'var(--gold-bg)', border: '1px solid var(--gold-border)', borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--gold-dark)', textTransform: 'uppercase', marginBottom: 3 }}>
                    Alabileceğiniz Miktar
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 900, color: 'var(--text-primary)' }}>
                    {tlToQtyBuyable.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {selectedAsset?.name}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'sepet' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: 10, alignItems: 'end' }}>
              <div>
                <label htmlFor="basket-asset" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
                  Varlık Ekle
                </label>
                <select id="basket-asset" value={newBasketSlug} onChange={(e) => setNewBasketSlug(e.target.value)}>
                  {items.map((i) => (
                    <option key={i.slug} value={i.slug}>{i.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="basket-qty" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
                  Miktar
                </label>
                <input id="basket-qty" type="number" min="0" step="any" value={newBasketQty} onChange={(e) => setNewBasketQty(e.target.value)} />
              </div>
              <button
                type="button"
                onClick={() => {
                  const q = parseFloat(newBasketQty.replace(',', '.'));
                  if (!q || q <= 0) return;
                  setBasket((prev) => [...prev, { id: Date.now(), slug: newBasketSlug, qty: q }]);
                }}
                style={{
                  background: 'var(--bg-header)',
                  color: '#FCE782',
                  border: 'none',
                  borderRadius: 8,
                  padding: '11px 16px',
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                + Sepete Ekle
              </button>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              {basket.map((row) => {
                const a = items.find((i) => i.slug === row.slug);
                if (!a) return null;
                return (
                  <div key={row.id} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '10px 12px', background: 'var(--bg-table-h)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {row.qty} × {a.name}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Bozdurma: <strong>{fmtTRY(row.qty * a.priceBuying)}</strong></span>
                      <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>Satış: <strong>{fmtTRY(row.qty * a.priceSelling)}</strong></span>
                      <button
                        type="button"
                        onClick={() => setBasket((prev) => prev.filter((x) => x.id !== row.id))}
                        style={{ background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="detail-dual-grid">
              <div style={{ background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Sepet Bozdurma (Alış) Toplamı</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-primary)', marginTop: 4 }}>{fmtTRY(basketTotals.buyTotal)}</div>
              </div>
              <div style={{ background: 'var(--gold-bg)', border: '1px solid var(--gold-border)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold-dark)', textTransform: 'uppercase' }}>Sepet Satın Alma (Satış) Toplamı</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-primary)', marginTop: 4 }}>{fmtTRY(basketTotals.sellTotal)}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'karzarar' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: 12, alignItems: 'end' }}>
            <div>
              <label htmlFor="kz-slug" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Altın / Döviz</label>
              <select id="kz-slug" value={kzSlug} onChange={(e) => setKzSlug(e.target.value)}>
                {items.map((i) => (
                  <option key={i.slug} value={i.slug}>{i.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="kz-qty" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Aldığınız Miktar</label>
              <input id="kz-qty" type="number" min="0" step="any" value={kzQty} onChange={(e) => setKzQty(e.target.value)} />
            </div>
            <div>
              <label htmlFor="kz-buy" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Aldığınız Birim Fiyat (₺)</label>
              <input id="kz-buy" type="number" min="0" step="any" value={kzBuyPrice} onChange={(e) => setKzBuyPrice(e.target.value)} />
            </div>
            <div style={{ background: kzDiff >= 0 ? 'var(--up-bg)' : 'var(--down-bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Güncel Bozdurma Net Kâr/Zarar
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: kzDiff >= 0 ? 'var(--up)' : 'var(--down)', marginTop: 3 }}>
                {kzDiff >= 0 ? '+' : ''}{fmtTRY(kzDiff)} ({kzPct >= 0 ? '+' : ''}{kzPct.toFixed(2)}%)
              </div>
            </div>
          </div>
        )}

        {tab === 'ayar' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: 12, alignItems: 'end' }}>
            <div>
              <label htmlFor="ayar-gram" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Ağırlık (Gram)</label>
              <input id="ayar-gram" type="number" min="0" step="any" value={ayarGram} onChange={(e) => setAyarGram(e.target.value)} />
            </div>
            <div>
              <label htmlFor="ayar-karat" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Ayar / Milyem</label>
              <select id="ayar-karat" value={String(ayarKarat)} onChange={(e) => setAyarKarat(parseFloat(e.target.value))}>
                <option value="0.995">24 Ayar (995 Milyem Has)</option>
                <option value="0.916">22 Ayar (916 Milyem Bilezik)</option>
                <option value="0.750">18 Ayar (750 Milyem Takı)</option>
                <option value="0.585">14 Ayar (585 Milyem Takı)</option>
                <option value="0.333">8 Ayar (333 Milyem)</option>
              </select>
            </div>
            <div style={{ background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>İçindeki Saf Has Altın</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', marginTop: 3 }}>
                {pureHasGrams.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} gr
              </div>
            </div>
            <div style={{ background: 'var(--gold-bg)', border: '1px solid var(--gold-border)', borderRadius: 8, padding: '10px 14px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--gold-dark)', textTransform: 'uppercase' }}>Has Altın Karşılığı (Alış / Satış)</div>
              <div style={{ fontSize: 14, fontWeight: 900, color: 'var(--text-primary)', marginTop: 3 }}>
                {fmtTRY(ayarValueBuy)} / {fmtTRY(ayarValueSell)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
