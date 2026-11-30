'use client';

import { useState, useEffect, useMemo } from 'react';
import { formatAssetPrice, getAssetSpec } from '@/lib/assets';

type RangeKey = '1d' | '5d' | '1mo' | '1y';

interface HistoryPoint {
  t: number;
  label: string;
  price: number;
}

interface HistoryPayload {
  points: HistoryPoint[];
  min: number;
  max: number;
  changePct: number;
}

const RANGES: { key: RangeKey; label: string }[] = [
  { key: '1d', label: '1 Gün' },
  { key: '5d', label: '1 Hafta' },
  { key: '1mo', label: '1 Ay' },
  { key: '1y', label: '1 Yıl' },
];

export default function PriceHistoryChart({ slug, title }: { slug: string; title?: string }) {
  const [range, setRange] = useState<RangeKey>('1mo');
  const [data, setData] = useState<HistoryPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const spec = getAssetSpec(slug);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setHoverIdx(null);

    fetch(`/api/history?slug=${encodeURIComponent(slug)}&range=${range}`)
      .then((r) => r.json())
      .then((json: HistoryPayload) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, range]);

  const width = 680;
  const height = 200;
  const padX = 14;
  const padY = 16;

  const { linePath, areaPath, coords } = useMemo(() => {
    const pts = data?.points || [];
    if (pts.length < 2) return { linePath: '', areaPath: '', coords: [] as { x: number; y: number }[] };
    const min = data!.min;
    const max = data!.max;
    const span = max - min || 1;

    const c = pts.map((p, i) => {
      const x = padX + (i / (pts.length - 1)) * (width - padX * 2);
      const y = height - padY - ((p.price - min) / span) * (height - padY * 2);
      return { x, y };
    });

    const lPath = c.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
    const aPath = `${lPath} L ${c[c.length - 1].x.toFixed(1)} ${height - padY} L ${c[0].x.toFixed(1)} ${height - padY} Z`;
    return { linePath: lPath, areaPath: aPath, coords: c };
  }, [data]);

  const pts = data?.points || [];
  const activeIdx = hoverIdx !== null && pts[hoverIdx] ? hoverIdx : pts.length > 0 ? pts.length - 1 : -1;
  const activePoint = activeIdx >= 0 ? pts[activeIdx] : null;
  const activeCoord = activeIdx >= 0 ? coords[activeIdx] : null;

  const fmtVal = (v: number) =>
    formatAssetPrice(v, spec ? { unit: spec.unit, decimals: spec.decimals } : undefined);

  const isUp = (data?.changePct ?? 0) >= 0;

  return (
    <section className="card" style={{ overflow: 'hidden' }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h2 className="card-header-title">{title || `${spec?.name || slug} Fiyat Grafiği`}</h2>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.68)' }}>
            Spot &amp; parite bazlı gerçek tarihsel fiyat hareketi
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRange(r.key)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: range === r.key ? '1px solid #FFD700' : '1px solid rgba(255,255,255,0.2)',
                background: range === r.key ? 'rgba(255,200,0,0.18)' : 'rgba(255,255,255,0.06)',
                color: range === r.key ? '#FCE782' : '#ffffff',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 18px', display: 'grid', gap: 12 }}>
        {/* Özet Değerler */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            {activePoint ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>
                  {fmtVal(activePoint.price)}
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
                  ({activePoint.label})
                </span>
              </div>
            ) : (
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Grafik verisi hazırlanıyor...</span>
            )}
          </div>

          {pts.length > 1 && data && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 12 }}>
              <span className="badge-gold">En Düşük: {fmtVal(data.min)}</span>
              <span className="badge-gold">En Yüksek: {fmtVal(data.max)}</span>
              <span className={isUp ? 'badge-up' : 'badge-down'}>
                {isUp ? '▲' : '▼'} {isUp ? '+' : ''}{data.changePct.toFixed(2)}%
              </span>
            </div>
          )}
        </div>

        {/* Pure-SVG Chart */}
        <div style={{ position: 'relative', width: '100%', minHeight: 180 }}>
          {loading && !pts.length ? (
            <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-table-h)', borderRadius: 10, fontSize: 13, color: 'var(--text-muted)' }}>
              Grafik yükleniyor...
            </div>
          ) : pts.length < 2 ? (
            <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-table-h)', borderRadius: 10, fontSize: 13, color: 'var(--text-muted)' }}>
              Bu varlık için tarihsel grafik verisi şu anda alınamıyor.
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${width} ${height}`}
              style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'none', cursor: 'crosshair' }}
              onMouseLeave={() => setHoverIdx(null)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = (e.clientX - rect.left) / rect.width;
                const idx = Math.min(pts.length - 1, Math.max(0, Math.round(relX * (pts.length - 1))));
                setHoverIdx(idx);
              }}
              onTouchMove={(e) => {
                if (!e.touches[0]) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = (e.touches[0].clientX - rect.left) / rect.width;
                const idx = Math.min(pts.length - 1, Math.max(0, Math.round(relX * (pts.length - 1))));
                setHoverIdx(idx);
              }}
              role="img"
              aria-label={`${spec?.name || slug} ${range} fiyat grafiği`}
            >
              <defs>
                <linearGradient id={`grad-${slug}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <line x1={padX} y1={padY} x2={width - padX} y2={padY} stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#e2e8f0" />

              <path d={areaPath} fill={`url(#grad-${slug})`} />
              <path d={linePath} fill="none" stroke="#b8860b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

              {activeCoord && (
                <>
                  <line x1={activeCoord.x} y1={padY} x2={activeCoord.x} y2={height - padY} stroke="#94a3b8" strokeDasharray="3 3" />
                  <circle cx={activeCoord.x} cy={activeCoord.y} r="5" fill="#FFD700" stroke="#0B172E" strokeWidth="2" />
                </>
              )}
            </svg>
          )}
        </div>

        {pts.length >= 2 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
            <span>{pts[0].label}</span>
            <span>{pts[Math.floor(pts.length / 2)].label}</span>
            <span>{pts[pts.length - 1].label}</span>
          </div>
        )}
      </div>
    </section>
  );
}
