'use client';

import { useState, useEffect } from 'react';
import { Bell, BellRing, Trash2, Volume2 } from 'lucide-react';
import { useLiveMarket } from './LiveMarketContext';
import { formatAssetPrice } from '@/lib/assets';

interface PriceAlert {
  id: string;
  slug: string;
  name: string;
  direction: 'below' | 'above';
  target: number;
  triggered: boolean;
}

const STORAGE_KEY = 'altinciniz_price_alerts_v1';

function playAlertBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1174, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.52);
  } catch {
    // ignore audio block
  }
}

export default function PriceAlertBox({ defaultSlug = 'gram-altin' }: { defaultSlug?: string }) {
  const { market } = useLiveMarket();
  const selectable = market.items.filter((i) => i.unit === 'TRY');

  const [slug, setSlug] = useState(defaultSlug);
  const [direction, setDirection] = useState<'below' | 'above'>('below');
  const [targetInput, setTargetInput] = useState('');
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [activeNotice, setActiveNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setAlerts(saved);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const selected = selectable.find((i) => i.slug === slug);
    if (selected && !targetInput) {
      setTargetInput(String(Math.round(selected.priceSelling)));
    }
  }, [slug, selectable, targetInput]);

  // Canlı fiyat değişiminde kurulu alarmları kontrol et
  useEffect(() => {
    if (!alerts.length) return;
    let changed = false;
    const next = alerts.map((a) => {
      if (a.triggered) return a;
      const item = market.items.find((i) => i.slug === a.slug);
      if (!item) return a;
      const hit =
        a.direction === 'below'
          ? item.priceSelling <= a.target
          : item.priceSelling >= a.target;
      if (hit) {
        changed = true;
        const msg = `${a.name} hedef fiyata ulaştı: ${formatAssetPrice(item.priceSelling, item)}`;
        setActiveNotice(msg);
        playAlertBeep();
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          try {
            new Notification('Altıncınız Fiyat Alarmı', { body: msg, icon: '/icons/icon-192.png' });
          } catch {
            // ignore notification errors on some mobile browsers
          }
        }
        return { ...a, triggered: true };
      }
      return a;
    });

    if (changed) {
      setAlerts(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  }, [market, alerts]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(targetInput.replace(',', '.'));
    if (!val || val <= 0) return;
    const item = selectable.find((i) => i.slug === slug);
    if (!item) return;

    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // ignore
      }
    }

    const newAlert: PriceAlert = {
      id: String(Date.now()),
      slug: item.slug,
      name: item.name,
      direction,
      target: val,
      triggered: false,
    };
    const next = [newAlert, ...alerts].slice(0, 6);
    setAlerts(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const removeAlert = (id: string) => {
    const next = alerts.filter((a) => a.id !== id);
    setAlerts(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <section className="card" style={{ padding: '18px 20px', display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={18} color="#997815" aria-hidden="true" />
          <h2 style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            Canlı Fiyat Alarmı Kur (Sesli &amp; Tarayıcı Uyarısı)
          </h2>
        </div>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Volume2 size={13} aria-hidden="true" /> Sekme açıkken otomatik uyarır
        </span>
      </div>

      {activeNotice && (
        <div
          role="alert"
          style={{
            background: '#ecfdf5',
            border: '1px solid #16a34a',
            borderRadius: 8,
            padding: '10px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
            fontWeight: 700,
            color: '#166534',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <BellRing size={16} /> {activeNotice}
          </span>
          <button
            type="button"
            onClick={() => setActiveNotice(null)}
            style={{ background: 'transparent', border: 'none', color: '#166534', fontWeight: 800, cursor: 'pointer' }}
          >
            Kapat
          </button>
        </div>
      )}

      <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: 10, alignItems: 'end' }}>
        <div>
          <label htmlFor="alert-asset" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
            Varlık
          </label>
          <select
            id="alert-asset"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setTargetInput('');
            }}
            style={{ width: '100%', padding: '9px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13, fontWeight: 600 }}
          >
            {selectable.map((i) => (
              <option key={i.slug} value={i.slug}>{i.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="alert-dir" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
            Koşul
          </label>
          <select
            id="alert-dir"
            value={direction}
            onChange={(e) => setDirection(e.target.value as 'below' | 'above')}
            style={{ width: '100%', padding: '9px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13, fontWeight: 600 }}
          >
            <option value="below">Fiyat Düşerse (≤)</option>
            <option value="above">Fiyat Çıkarsa (≥)</option>
          </select>
        </div>

        <div>
          <label htmlFor="alert-price" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
            Hedef Satış (₺)
          </label>
          <input
            id="alert-price"
            type="number"
            min="0"
            step="any"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            style={{ width: '100%', padding: '9px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13, fontWeight: 700 }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: 'var(--bg-header)',
            color: '#FCE782',
            border: 'none',
            borderRadius: 8,
            padding: '10px 14px',
            fontSize: 13,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Alarm Ekle
        </button>
      </form>

      {alerts.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {alerts.map((a) => (
            <div
              key={a.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 10px',
                borderRadius: 8,
                border: a.triggered ? '1px solid #16a34a' : '1px solid var(--gold-border)',
                background: a.triggered ? '#ecfdf5' : 'var(--gold-bg)',
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              <span>
                {a.name} {a.direction === 'below' ? '≤' : '≥'} {new Intl.NumberFormat('tr-TR').format(a.target)} ₺
                {a.triggered ? ' ✓ Çaldı' : ' (Aktif)'}
              </span>
              <button
                type="button"
                onClick={() => removeAlert(a.id)}
                aria-label={`${a.name} alarmını sil`}
                style={{ background: 'transparent', border: 'none', color: '#b91c1c', cursor: 'pointer', display: 'inline-flex' }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
