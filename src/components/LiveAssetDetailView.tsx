'use client';

import Link from 'next/link';
import { useLiveMarket } from './LiveMarketContext';
import { ASSET_SPECS, formatAssetPrice, getAssetSpec } from '@/lib/assets';
import PriceCard from './PriceCard';
import Converter from './Converter';
import PriceHistoryChart from './PriceHistoryChart';
import PriceAlertBox from './PriceAlertBox';
import BankTable from './BankTable';
import TcmbTable from './TcmbTable';
import SharePriceCard from './SharePriceCard';

export default function LiveAssetDetailView({ slug }: { slug: string }) {
  const { market, isSyncing, refreshNow } = useLiveMarket();
  const { items, serbestItems, banks, bankUsd, bankEur, tcmbRates, tcmbDate, updateDate, updateDateLong, updatedIso } = market;

  const spec = getAssetSpec(slug);
  const item = items.find((i) => i.slug === slug);

  if (!spec || !item) return null;

  const serbestMatch = serbestItems.find((s) => s.slug === item.slug);
  const spread = Math.max(0, item.priceSelling - item.priceBuying);
  const spreadPct = item.priceSelling > 0 ? (spread / item.priceSelling) * 100 : 0;
  const isUp = (item.changePercent ?? 0) >= 0;

  const categoryLabel =
    item.type === 'gold' ? 'Altın Fiyatları' : item.type === 'currency' ? 'Döviz Kurları' : 'Değerli Madenler';

  const buyStr = formatAssetPrice(item.priceBuying, item);
  const sellStr = formatAssetPrice(item.priceSelling, item);

  const faqs = [
    {
      q: `Bugün ${spec.name} alış ve satış fiyatı ne kadar?`,
      a: `${updateDateLong} canlı verilerine göre ${spec.name} alış (bozdurma) fiyatı ${buyStr}, satış fiyatı ise ${sellStr} seviyesindedir.`,
    },
    {
      q: `${spec.name} alış-satış makası ne kadar?`,
      a: `Anlık piyasa ekranına göre ${spec.name} için alış ile satış arasındaki makas ${formatAssetPrice(spread, item)} (yaklaşık %${spreadPct.toFixed(2)}) düzeyindedir.`,
    },
    ...spec.extraFaq,
  ];

  const relatedItems = items
    .filter((i) => i.slug !== item.slug && (i.type === item.type || ['gram-altin', 'ceyrek-altin', 'dolar'].includes(i.slug)))
    .slice(0, 4);

  return (
    <div className="page-content animate-in">
      {/* Breadcrumb */}
      <nav className="breadcrumb" aria-label="Sayfa konumu">
        <Link href="/">Ana Sayfa</Link>
        <span aria-hidden="true">/</span>
        <Link href="/">{categoryLabel}</Link>
        <span aria-hidden="true">/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{spec.name}</span>
      </nav>

      {/* Ana Fiyat Hero Kartı */}
      <section className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
          <div style={{ flex: '1 1 280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="live-badge">Canlı</span>
              {spec.purity && <span className="badge-gold">{spec.purity}</span>}
              {spec.weight && <span className="badge-gold">{spec.weight}</span>}
            </div>

            <h1 style={{ fontSize: 'clamp(22px, 5vw, 28px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 10px', lineHeight: 1.2 }}>
              {spec.name} Fiyatı Ne Kadar?
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: '0 0 12px', maxWidth: 640 }}>
              {spec.seoLead}
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span>
                {updateDateLong} · Son Güncelleme:{' '}
                <time dateTime={updatedIso} style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                  {updateDate}
                </time>
              </span>
              <button
                type="button"
                onClick={refreshNow}
                style={{
                  background: 'var(--bg-table-h)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 6,
                  padding: '2px 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                {isSyncing ? 'Güncelleniyor...' : '↻ Yenile'}
              </button>
            </p>
          </div>

          <div style={{ flex: '1 1 280px', maxWidth: 440, display: 'grid', gap: 10 }}>
            <div className="detail-dual-grid">
              <div style={{ background: 'var(--bg-table-h)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  Alış (Bozdurma)
                </div>
                <div style={{ fontSize: 'clamp(17px, 4.5vw, 22px)', fontWeight: 800, color: 'var(--text-primary)' }}>{buyStr}</div>
              </div>

              <div style={{ background: 'var(--gold-bg)', border: '1px solid var(--gold-border)', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--gold-dark)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  Satış Fiyatı
                </div>
                <div style={{ fontSize: 'clamp(18px, 4.8vw, 24px)', fontWeight: 900, color: 'var(--text-primary)' }}>{sellStr}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'var(--bg-table-h)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 12 }}>
              <span>
                Makas: <strong style={{ color: 'var(--text-primary)' }}>{formatAssetPrice(spread, item)}</strong> (%{spreadPct.toFixed(2)})
              </span>
              {item.changePercent !== undefined && (
                <span className={isUp ? 'badge-up' : 'badge-down'}>
                  {isUp ? '▲' : '▼'} {Math.abs(item.changePercent).toFixed(2)}%
                </span>
              )}
              {serbestMatch && serbestMatch.priceSelling !== item.priceSelling && (
                <span style={{ color: 'var(--text-secondary)' }}>
                  Serbest: <strong>{formatAssetPrice(serbestMatch.priceSelling, item)}</strong>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* AI Overview Hızlı Cevap Kapsülü + Dolar Paritesi */}
      <section className="card" style={{ padding: '14px 18px', borderLeft: '4px solid var(--gold)', background: '#fffdf7', display: 'grid', gap: 8 }}>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Kısa Cevap ({updateDateLong}):</strong>{' '}
          1 {spec.unitLabel} <strong>{spec.name}</strong> bugün canlı piyasada <strong>{buyStr}</strong> seviyesinden alınıp{' '}
          <strong>{sellStr}</strong> seviyesinden satılmaktadır. Alış-satış makası {formatAssetPrice(spread, item)} tutarındadır.
        </p>
        {(() => {
          const usd = items.find((i) => i.slug === 'dolar');
          if (item.unit === 'TRY' && item.slug !== 'dolar' && usd && usd.priceSelling > 0) {
            const inUsd = item.priceSelling / usd.priceSelling;
            return (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge-gold">
                  Dolar Karşılığı: 1 {spec.unitLabel} {spec.shortName} ≈ ${inUsd.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </span>
                <span className="badge-gold">
                  Alış / Satış Makası: %{spreadPct.toFixed(2)}
                </span>
              </div>
            );
          }
          return null;
        })()}
      </section>

      {/* Hızlı Çoklu Miktar Tablosu */}
      {spec.quickAmounts.length > 1 && item.unit === 'TRY' && (
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="card-header">
            <h2 className="card-header-title">Hızlı {spec.shortName} Hesaplama Tablosu</h2>
            <span className="hide-mobile" style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.75)' }}>
              CANLI ÇARPAN
            </span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="price-table" aria-label={`${spec.name} miktar tablosu`}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', paddingLeft: 14 }}>Miktar</th>
                  <th style={{ textAlign: 'right' }}>Bozdurma (Alış)</th>
                  <th style={{ textAlign: 'right', paddingRight: 14 }}>Satış Tutarı</th>
                </tr>
              </thead>
              <tbody>
                {spec.quickAmounts.map((qty) => (
                  <tr key={qty}>
                    <td style={{ paddingLeft: 14 }}>
                      <span className="price-name">
                        {new Intl.NumberFormat('tr-TR').format(qty)} {spec.unitLabel} {spec.shortName}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <span className="price-buy">{formatAssetPrice(qty * item.priceBuying, item)}</span>
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap', paddingRight: 14 }}>
                      <span className="price-sell">{formatAssetPrice(qty * item.priceSelling, item)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Çevirici */}
      {item.unit === 'TRY' && (
        <section aria-label="Özel miktar hesaplama">
          <Converter items={items} defaultSlug={item.slug} />
        </section>
      )}

      {/* Gerçek Tarihsel Fiyat Grafiği */}
      {item.unit !== 'RATIO' && (
        <PriceHistoryChart slug={item.slug} title={`${spec.name} Fiyat Grafiği`} />
      )}

      {/* Fiyat Alarmı */}
      {item.unit === 'TRY' && <PriceAlertBox defaultSlug={item.slug} />}

      {/* Dövizlerde Bankalar Arası Makas ve TCMB Resmi Kuru */}
      {item.slug === 'dolar' && (
        <>
          <BankTable banks={banks} bankUsd={bankUsd} bankEur={bankEur} defaultTab="usd" />
          <TcmbTable rates={tcmbRates.filter((r) => ['USD', 'EUR', 'GBP', 'CHF'].includes(r.code))} tcmbDate={tcmbDate} />
        </>
      )}
      {item.slug === 'euro' && (
        <>
          <BankTable banks={banks} bankUsd={bankUsd} bankEur={bankEur} defaultTab="eur" />
          <TcmbTable rates={tcmbRates.filter((r) => ['EUR', 'USD', 'GBP', 'CHF'].includes(r.code))} tcmbDate={tcmbDate} />
        </>
      )}

      {/* Tek Tıkla Paylaşılabilir Fiyat Kartı */}
      <SharePriceCard />

      {/* Rehber ve SSS */}
      <div className="responsive-two-col">
        <section className="seo-section">
          <h2>{spec.name} Nedir ve Fiyatı Nasıl Belirlenir?</h2>
          <p>{spec.aboutText}</p>
          <p>
            Daha fazla teknik detay için{' '}
            <Link href="/makaleler" style={{ color: 'var(--gold-dark)', fontWeight: 700 }}>
              altın rehberlerimizi
            </Link>{' '}
            okuyabilir veya{' '}
            <Link href="/hesaplama" style={{ color: 'var(--gold-dark)', fontWeight: 700 }}>
              detaylı hesaplama aracını
            </Link>{' '}
            kullanabilirsiniz.
          </p>
        </section>

        <section className="seo-section">
          <h2>{spec.shortName} Sık Sorulan Sorular</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            {faqs.map(({ q, a }) => (
              <details key={q} open style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                <summary style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', cursor: 'pointer' }}>{q}</summary>
                <p style={{ marginTop: 6 }}>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* İlgili Altınlar */}
      {relatedItems.length > 0 && (
        <section>
          <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 12px' }}>
            İlgili Canlı Piyasa Fiyatları
          </h2>
          <div className="summary-grid">
            {relatedItems.map((rel) => (
              <PriceCard key={rel.slug} item={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Diğer Varlıklar */}
      <section className="seo-section">
        <h2>Diğer Altın ve Döviz Fiyatları</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Object.values(ASSET_SPECS)
            .filter((s) => s.slug !== spec.slug)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                prefetch={false}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-table-h)',
                  color: 'var(--text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {s.shortName}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
