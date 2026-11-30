'use client';

import { useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { useLiveMarket } from './LiveMarketContext';
import { formatAssetPrice } from '@/lib/assets';

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function SharePriceCard() {
  const { market } = useLiveMarket();
  const [busy, setBusy] = useState(false);

  const gram = market.items.find((i) => i.slug === 'gram-altin');
  const ceyrek = market.items.find((i) => i.slug === 'ceyrek-altin');
  const bilezik = market.items.find((i) => i.slug === '22-ayar-bilezik');
  const dolar = market.items.find((i) => i.slug === 'dolar');
  const euro = market.items.find((i) => i.slug === 'euro');

  const generatePngBlob = async (): Promise<Blob | null> => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Background Navy Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 675);
    bgGrad.addColorStop(0, '#0B172E');
    bgGrad.addColorStop(1, '#1B2F52');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 675);

    // Top Gold A Badge
    const goldGrad = ctx.createLinearGradient(56, 48, 120, 112);
    goldGrad.addColorStop(0, '#FFF29C');
    goldGrad.addColorStop(0.5, '#FFC800');
    goldGrad.addColorStop(1, '#D48800');
    ctx.fillStyle = goldGrad;
    roundRect(ctx, 56, 48, 64, 64, 14);
    ctx.fill();

    ctx.fillStyle = '#0B172E';
    ctx.font = '900 42px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', 88, 82);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFD700';
    ctx.font = '900 32px Inter, Arial, sans-serif';
    ctx.fillText('ALTINCINIZ', 140, 68);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '600 18px Inter, Arial, sans-serif';
    ctx.fillText(`${market.updateDateLong} · Saat ${market.updateDate} · Canlı Kapalıçarşı Özeti`, 140, 100);

    // Cards Grid (4 key boxes)
    const cards = [
      { title: 'GRAM ALTIN', item: gram },
      { title: 'ÇEYREK ALTIN', item: ceyrek },
      { title: '22 AYAR BİLEZİK', item: bilezik },
      { title: 'AMERIKAN DOLARI', item: dolar },
    ];

    cards.forEach((c, idx) => {
      if (!c.item) return;
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 56 + col * 556;
      const y = 152 + row * 206;
      const w = 532;
      const h = 182;

      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.strokeStyle = 'rgba(255,200,0,0.35)';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y, w, h, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FCE782';
      ctx.font = '800 18px Inter, Arial, sans-serif';
      ctx.fillText(c.title, x + 28, y + 40);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 46px Inter, Arial, sans-serif';
      ctx.fillText(formatAssetPrice(c.item.priceSelling, c.item), x + 28, y + 98);

      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = '600 20px Inter, Arial, sans-serif';
      ctx.fillText(`Alış: ${formatAssetPrice(c.item.priceBuying, c.item)}`, x + 28, y + 148);

      if (c.item.changePercent !== undefined) {
        const up = c.item.changePercent >= 0;
        ctx.fillStyle = up ? '#4ade80' : '#f87171';
        ctx.font = '800 22px Inter, Arial, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`${up ? '▲' : '▼'} ${Math.abs(c.item.changePercent).toFixed(2)}%`, x + w - 28, y + 148);
        ctx.textAlign = 'left';
      }
    });

    // Footer bar
    ctx.strokeStyle = 'rgba(255,200,0,0.3)';
    ctx.beginPath();
    ctx.moveTo(56, 592);
    ctx.lineTo(1144, 592);
    ctx.stroke();

    ctx.fillStyle = '#FFD700';
    ctx.font = '800 22px Inter, Arial, sans-serif';
    ctx.fillText('https://altinciniz.com', 56, 632);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '700 20px Inter, Arial, sans-serif';
    ctx.fillText(`Euro: ${euro ? formatAssetPrice(euro.priceSelling, euro) : '—'}  |  X: @altinciniz`, 1144, 632);

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  };

  const shareText = `📊 Altıncınız Canlı Piyasa (${market.updateDate}):\n• Gram Altın: ${gram ? formatAssetPrice(gram.priceSelling, gram) : '—'}\n• Çeyrek Altın: ${ceyrek ? formatAssetPrice(ceyrek.priceSelling, ceyrek) : '—'}\n• 22 Ayar Bilezik: ${bilezik ? formatAssetPrice(bilezik.priceSelling, bilezik) : '—'}\n• Dolar: ${dolar ? formatAssetPrice(dolar.priceSelling, dolar) : '—'}\nCanlı takip: https://altinciniz.com`;

  const handleDownload = async () => {
    setBusy(true);
    try {
      const blob = await generatePngBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `altinciniz-fiyatlar-${market.updateDate.replace(/:/g, '-')}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  const handleNativeOrWhatsApp = async () => {
    setBusy(true);
    try {
      const blob = await generatePngBlob();
      if (blob && typeof navigator !== 'undefined' && navigator.canShare) {
        const file = new File([blob], 'altinciniz-canli-fiyatlar.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Altıncınız Canlı Altın Fiyatları',
            text: shareText,
            files: [file],
          });
          return;
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    } catch {
      // ignore cancel
    } finally {
      setBusy(false);
    }
  };

  const xIntentUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  return (
    <section
      className="card"
      style={{
        padding: '16px 18px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        background: 'linear-gradient(90deg, #0f1e38 0%, #1b2f52 100%)',
        color: '#ffffff',
      }}
    >
      <div style={{ display: 'grid', gap: 3 }}>
        <div style={{ fontSize: 15, fontWeight: 900, color: '#FFD700', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Share2 size={16} aria-hidden="true" />
          Günün Canlı Fiyat Kartını Paylaş
        </div>
        <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.78)' }}>
          Tek tıkla Altıncınız imzalı görsel kart oluşturun, WhatsApp veya X&apos;te paylaşın.
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button
          type="button"
          disabled={busy}
          onClick={handleDownload}
          style={{
            background: 'linear-gradient(135deg, #FFC800 0%, #D4AF37 100%)',
            color: '#0B172E',
            border: 'none',
            borderRadius: 8,
            padding: '8px 13px',
            fontSize: 12,
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Download size={14} aria-hidden="true" />
          {busy ? 'Hazırlanıyor...' : 'PNG Kart İndir'}
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={handleNativeOrWhatsApp}
          style={{
            background: '#16a34a',
            color: '#ffffff',
            border: 'none',
            borderRadius: 8,
            padding: '8px 13px',
            fontSize: 12,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          WhatsApp&apos;ta Paylaş
        </button>

        <a
          href={xIntentUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#ffffff',
            borderRadius: 8,
            padding: '8px 13px',
            fontSize: 12,
            fontWeight: 800,
            textDecoration: 'none',
          }}
        >
          X&apos;te Paylaş
        </a>
      </div>
    </section>
  );
}
