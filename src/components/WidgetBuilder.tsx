'use client';

import { useState } from 'react';

export default function WidgetBuilder() {
  const [theme, setTheme] = useState<'light' | 'navy'>('light');
  const [copied, setCopied] = useState(false);

  const embedCode = `<iframe src="https://altinciniz.com/embed?theme=${theme}" width="100%" height="295" style="border:0;max-width:440px;border-radius:12px;" loading="lazy" title="Altıncınız Canlı Altın Fiyatları"></iframe>`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard block
    }
  };

  return (
    <div className="responsive-two-col">
      <section className="card" style={{ padding: '20px', display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Widget Teması ve HTML Kodu
        </h2>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`preset-btn${theme === 'light' ? ' active' : ''}`}
            style={{ padding: '8px 14px' }}
          >
            Aydınlık Tema
          </button>
          <button
            type="button"
            onClick={() => setTheme('navy')}
            className={`preset-btn${theme === 'navy' ? ' active' : ''}`}
            style={{ padding: '8px 14px' }}
          >
            Lacivert Tema
          </button>
        </div>

        <div>
          <label htmlFor="widget-code-area" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
            Kopyala &amp; Yapıştır HTML Kodu
          </label>
          <textarea
            id="widget-code-area"
            readOnly
            rows={4}
            value={embedCode}
            style={{
              width: '100%',
              padding: 12,
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
              fontSize: 12,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              color: 'var(--text-primary)',
            }}
          />
        </div>

        <button
          type="button"
          onClick={copyCode}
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
          {copied ? '✓ Kod Kopyalandı!' : 'HTML Kodunu Kopyala'}
        </button>
      </section>

      <section className="card" style={{ padding: '20px', display: 'grid', gap: 12 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Canlı Önizleme
        </h2>
        <iframe
          src={`/embed?theme=${theme}`}
          width="100%"
          height="295"
          style={{ border: 0, maxWidth: 440, borderRadius: 12 }}
          title="Canlı Altın Fiyatları Widget Önizlemesi"
        />
      </section>
    </div>
  );
}
