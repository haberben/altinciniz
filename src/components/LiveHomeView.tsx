'use client';

import Link from 'next/link';
import { useLiveMarket } from './LiveMarketContext';
import { formatAssetPrice } from '@/lib/assets';
import { SEO_GUIDES } from '@/lib/guides';
import { TURKISH_CITIES } from '@/lib/cities';
import PriceCard from './PriceCard';
import GoldTabTable from './GoldTabTable';
import DataTable from './DataTable';
import BankTable from './BankTable';
import Converter from './Converter';
import PriceHistoryChart from './PriceHistoryChart';
import PriceAlertBox from './PriceAlertBox';
import TcmbTable from './TcmbTable';
import SharePriceCard from './SharePriceCard';

const GOLD_ORDER = [
  'gram-altin', 'has-altin', '22-ayar-bilezik', '18-ayar-altin', '14-ayar-altin',
  'ceyrek-altin', 'ceyrek-eski', 'yarim-altin', 'yarim-eski',
  'tam-altin', 'tam-eski', 'cumhuriyet-altini', 'ata-altin', 'besli-ata',
  'gremse-altin', 'ikibucuk-altin', 'resat-altin', 'hamit-altin',
];

export default function LiveHomeView() {
  const { market, isSyncing, refreshNow } = useLiveMarket();
  const { items, serbestItems, banks, bankUsd, bankEur, tcmbRates, tcmbDate, updateDate, updateDateLong, updatedIso, activeSource } = market;

  const tableGolds = [
    ...GOLD_ORDER.map((s) => items.find((i) => i.slug === s)).filter(Boolean),
    ...items.filter((i) => i.type === 'gold' && !GOLD_ORDER.includes(i.slug)),
  ] as typeof items;

  const currencies = items.filter((i) => i.type === 'currency');
  const metals = items.filter((i) => i.type === 'metal');

  const gramAltin = items.find((i) => i.slug === 'gram-altin');
  const ceyrek = items.find((i) => i.slug === 'ceyrek-altin');
  const bilezik22 = items.find((i) => i.slug === '22-ayar-bilezik');
  const dolar = items.find((i) => i.slug === 'dolar');
  const euro = items.find((i) => i.slug === 'euro');

  const bestBank = banks?.[0];
  const gramInUsd = gramAltin && dolar && dolar.priceSelling > 0
    ? gramAltin.priceSelling / dolar.priceSelling
    : 0;
  const serbestGram = serbestItems?.find((i) => i.slug === 'gram-altin');
  const retailWholesaleDiff = gramAltin && serbestGram
    ? gramAltin.priceSelling - serbestGram.priceSelling
    : 0;

  const faqs = [
    {
      q: 'Bugün gram altın ne kadar?',
      a: `Anlık Kapalıçarşı verilerine göre gram altın alış fiyatı ${gramAltin ? formatAssetPrice(gramAltin.priceBuying, gramAltin) : 'canlı tablodan'}, satış fiyatı ise ${gramAltin ? formatAssetPrice(gramAltin.priceSelling, gramAltin) : 'güncel olarak'} seviyesindedir.`,
    },
    {
      q: 'Çeyrek altın kaç TL oldu?',
      a: `Bugün yeni tarihli çeyrek altın alış ${ceyrek ? formatAssetPrice(ceyrek.priceBuying, ceyrek) : 'güncel'}, satış ${ceyrek ? formatAssetPrice(ceyrek.priceSelling, ceyrek) : 'canlı'} fiyattan işlem görmektedir. Çeyrek altın 22 ayar olup 1,75 gram ağırlığındadır.`,
    },
    {
      q: '22 ayar bilezik gram fiyatı ne kadar?',
      a: `22 ayar bilezik (%91,6 saflık) anlık gram satış fiyatı ${bilezik22 ? formatAssetPrice(bilezik22.priceSelling, bilezik22) : 'tabloda yer aldığı şekildedir'}. Model işçiliğine göre vitrin fiyatı değişebilir.`,
    },
    {
      q: 'Has altın ile gram altın arasındaki fark nedir?',
      a: 'Has altın %99,5-%99,9 saflıkta ham 24 ayar altındır ve tüm kuyumcu fiyatlamalarının bazını oluşturur. Paketli gram altınlarda rafineri ve ambalaj maliyeti nedeniyle küçük fark bulunabilir.',
    },
    {
      q: 'Kapalıçarşı ve banka altın fiyatları neden farklıdır?',
      a: 'Kapalıçarşı fiziki arz-talep ve dar makasla çalışırken, bankalar dijital altın alım-satımında özellikle mesai saatleri dışında daha geniş makas aralığı uygulayabilir. Banka makas tablomuzdan en uygun kurumu kıyaslayabilirsiniz.',
    },
  ];

  const quickLinks = [
    { label: 'Gram Altın Fiyatı', href: '/gram-altin' },
    { label: 'Çeyrek Altın Ne Kadar?', href: '/ceyrek-altin' },
    { label: '22 Ayar Bilezik Gram', href: '/22-ayar-bilezik' },
    { label: 'Cumhuriyet Altını', href: '/cumhuriyet-altini' },
    { label: 'Tam Altın Fiyatı', href: '/tam-altin' },
    { label: 'Yarım Altın Fiyatı', href: '/yarim-altin' },
    { label: 'Ata Altın Fiyatı', href: '/ata-altin' },
    { label: 'Reşat Altın Fiyatı', href: '/resat-altin' },
    { label: 'İkibuçuk (Gremse) Altın', href: '/ikibucuk-altin' },
    { label: 'Canlı Dolar Kuru', href: '/dolar' },
    { label: 'Canlı Euro Kuru', href: '/euro' },
    { label: 'Gümüş Gram Fiyatı', href: '/gumus' },
    { label: 'Gram Platin Fiyatı', href: '/gram-platin' },
    { label: 'TCMB Resmi Kurları', href: '/tcmb-kurlari' },
    { label: 'Geçmiş Altın Kıyaslama', href: '/karsilastirma' },
    { label: 'Tam Ekran Canlı Pano', href: '/ekran' },
    { label: 'Altın Hesaplama Aracı', href: '/hesaplama' },
    { label: 'Zekat Hesaplama', href: '/zekat-hesaplama' },
    { label: 'Altın Birikim Simülatörü', href: '/birikim-hesaplama' },
    { label: 'Ekonomi Takvimi', href: '/ekonomi-takvimi' },
    { label: 'Sitene Ekle (Widget)', href: '/widget' },
    { label: 'Altın Rehberi & Makaleler', href: '/makaleler' },
  ];

  const featuredGuides = Object.values(SEO_GUIDES).slice(0, 6);

  return (
    <div className="page-content animate-in">
      {/* Sayfa Başlığı + Canlı Saat + Yenile */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 'clamp(21px, 4.8vw, 26px)', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px', lineHeight: 1.25 }}>
            Canlı Altın Fiyatları: Kapalıçarşı Gram Altın, Çeyrek ve Döviz Kurları{' '}
            <span className="live-badge" style={{ verticalAlign: 'middle', marginLeft: 4 }}>
              ANLIK
            </span>
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span>
              {updateDateLong} · Akış: <strong style={{ color: 'var(--text-primary)' }}>{activeSource}</strong> · Güncelleme:{' '}
              <time dateTime={updatedIso} style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                {updateDate}
              </time>
            </span>
            <button
              type="button"
              onClick={refreshNow}
              style={{
                background: 'var(--bg-card)',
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
      </div>

      {/* Hızlı Özet Kartları (2x2 Mobilde, 4 Masaüstünde) */}
      <div className="summary-grid">
        {[gramAltin, ceyrek, dolar, euro]
          .filter((x): x is NonNullable<typeof x> => Boolean(x))
          .map((item) => (
            <PriceCard key={item.slug} item={item} />
          ))}
      </div>

      {/* AI Overview / Hızlı Piyasa Özeti Kapsülü */}
      {gramAltin && ceyrek && dolar && (
        <section
          className="card"
          aria-label="Anlık piyasa özeti"
          style={{
            padding: '14px 18px',
            borderLeft: '4px solid var(--gold)',
            background: '#fffdf7',
            display: 'grid',
            gap: 10,
          }}
        >
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65 }}>
            <strong style={{ color: 'var(--text-primary)' }}>Anlık Piyasa Özeti ({updateDateLong}):</strong>{' '}
            Kapalıçarşı’da <strong>gram altın</strong> alış <strong>{formatAssetPrice(gramAltin.priceBuying, gramAltin)}</strong>, satış{' '}
            <strong>{formatAssetPrice(gramAltin.priceSelling, gramAltin)}</strong>; <strong>çeyrek altın</strong> satış{' '}
            <strong>{formatAssetPrice(ceyrek.priceSelling, ceyrek)}</strong> ve <strong>Dolar kuru</strong>{' '}
            <strong>{formatAssetPrice(dolar.priceSelling, dolar)}</strong> seviyesinden işlem görmektedir.
          </p>

          {/* Sıfır Gecikmeli Canlı Piyasa Nabzı Göstergeleri */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12 }}>
            {bestBank && (
              <span className="badge-up">
                En Dar Banka Makası: {bestBank.name} ({bestBank.spread.toFixed(2)} ₺)
              </span>
            )}
            {gramInUsd > 0 && (
              <span className="badge-gold">
                1 Gram Altın = ${gramInUsd.toFixed(2)} USD
              </span>
            )}
            {retailWholesaleDiff !== 0 && (
              <span className="badge-gold">
                Kapalıçarşı–Serbest Farkı: {retailWholesaleDiff > 0 ? '+' : ''}{retailWholesaleDiff.toFixed(2)} ₺
              </span>
            )}
          </div>
        </section>
      )}

      {/* Sekmeli Altın Tablosu */}
      <GoldTabTable items={tableGolds} serbestItems={serbestItems} />

      {/* Gerçek Tarihsel Gram Altın Grafiği (1G / 1H / 1A / 1Y) */}
      <PriceHistoryChart slug="gram-altin" title="Gram Altın Fiyat Grafiği (1G · 1H · 1A · 1Y)" />

      {/* Canlı Fiyat Alarmı & Tek Tıkla Paylaşılabilir Fiyat Kartı */}
      <PriceAlertBox defaultSlug="gram-altin" />
      <SharePriceCard />

      {/* Hızlı Geçiş: Geçmiş Kıyaslama & Tam Ekran Modu */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <Link
          href="/karsilastirma"
          style={{
            flex: '1 1 260px',
            padding: '12px 16px',
            borderRadius: 12,
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-card)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--text-primary)' }}>
              Geçmiş Altın Getirisi &amp; Başabaş Analizi
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
              Altın mı Döviz mi Gümüş mü? 5G · 1A · 3A · 6A · 1Y karşılaştırın
            </div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--gold-dark)' }}>Kıyasla →</span>
        </Link>
        <Link
          href="/ekran"
          style={{
            flex: '1 1 260px',
            padding: '12px 16px',
            borderRadius: 12,
            border: '1px solid rgba(212,175,55,0.45)',
            background: 'linear-gradient(135deg, rgba(11,23,46,0.96), rgba(27,47,82,0.96))',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#FCE782' }}>
              Tam Ekran Kuyumcu &amp; Ofis Panosu
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>
              Dikkat dağıtmayan büyük puntolu canlı ekranı başlatın
            </div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#FCE782' }}>Tam Ekran ↗</span>
        </Link>
      </div>

      {/* Döviz ve Değerli Madenler */}
      <div className="market-two-col">
        <DataTable items={currencies} title="Canlı Döviz Kurları" />
        {metals.length > 0 && <DataTable items={metals} title="Değerli Madenler & Ons" />}
      </div>

      {/* Bankalar Arası Altın & Döviz Tablosu */}
      <BankTable banks={banks} bankUsd={bankUsd} bankEur={bankEur} />

      {/* TCMB Resmi Günlük Kurları */}
      <div style={{ display: 'grid', gap: 8 }}>
        <TcmbTable rates={tcmbRates} tcmbDate={tcmbDate} compact />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link href="/tcmb-kurlari" style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--gold-dark)', textDecoration: 'none' }}>
            Tüm 19+ TCMB Resmi Kurları ve Çapraz Kurlar →
          </Link>
        </div>
      </div>

      {/* Hesaplama Aracı */}
      <section aria-label="Canlı altın hesaplama aracı">
        <Converter items={items} />
      </section>

      {/* Öne Çıkan Rehber Makaleler */}
      <section className="seo-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>Altın Yatırımı ve Hesaplama Rehberleri</h2>
          <Link href="/makaleler" style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold-dark)', textDecoration: 'none' }}>
            Tüm 14 Makaleyi Gör →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 14 }}>
          {featuredGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/altin/${g.slug}`}
              prefetch={false}
              style={{
                padding: '14px 16px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'var(--bg-table-h)',
                textDecoration: 'none',
                display: 'grid',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--gold-dark)' }}>{g.badge}</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.35 }}>{g.title}</span>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{g.description}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Hızlı Sayfalar */}
      <section className="seo-section">
        <h2>Popüler Altın, Döviz ve Araç Sayfaları</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {quickLinks.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              prefetch={false}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-table-h)',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {q.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Şehir Bazlı Altın Fiyatları */}
      <section className="seo-section">
        <h2>İl İl Canlı Altın Fiyatları</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Object.values(TURKISH_CITIES).map((c) => (
            <Link
              key={c.slug}
              href={`/sehir/${c.slug}`}
              style={{
                padding: '6px 13px',
                borderRadius: 999,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-table-h)',
                color: 'var(--text-primary)',
                fontSize: 12.5,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {c.name} Altın Fiyatları
            </Link>
          ))}
        </div>
      </section>

      {/* Sık Sorulan Sorular */}
      <section className="seo-section">
        <h2>Sık Sorulan Sorular</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {faqs.map(({ q, a }) => (
            <details key={q} style={{ borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
              <summary style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', cursor: 'pointer' }}>{q}</summary>
              <p style={{ marginTop: 8 }}>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
