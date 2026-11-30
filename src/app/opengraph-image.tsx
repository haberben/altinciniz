import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Altıncınız – Canlı Kapalıçarşı Altın ve Döviz Fiyatları';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0b172e 0%, #1b2f52 60%, #13233f 100%)',
          padding: '64px 72px',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #FFF29C 0%, #FFC800 50%, #D48800 100%)',
              border: '3px solid #FFF8C9',
              color: '#0b172e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 42,
              fontWeight: 900,
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: '#FFD700' }}>ALTINCINIZ</span>
            <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.78)' }}>altinciniz.com</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.12, color: '#ffffff' }}>
            Canlı Kapalıçarşı Altın ve Döviz Fiyatları
          </div>
          <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.84)' }}>
            Gram Altın • Çeyrek Altın • 22 Ayar Bilezik • Banka Makasları • Hesaplama
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '2px solid rgba(255,200,0,0.4)', paddingTop: 24 }}>
          <span style={{ fontSize: 22, color: '#4ade80', fontWeight: 700 }}>● Saniyesinde Canlı Güncelleme</span>
          <span style={{ fontSize: 22, color: '#FFD700', fontWeight: 700 }}>Türkiye Geneli Şehir &amp; Banka Kıyaslaması</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
