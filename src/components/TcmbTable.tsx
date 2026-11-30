import type { TcmbRate } from '@/lib/api';

export default function TcmbTable({ rates, tcmbDate, compact = false }: { rates: TcmbRate[]; tcmbDate?: string; compact?: boolean }) {
  if (!rates?.length) return null;

  const list = compact ? rates.slice(0, 6) : rates;
  const fmt = (n: number) =>
    n > 0 ? new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(n) : '—';

  return (
    <section className="card" style={{ overflow: 'hidden' }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: 6 }}>
        <h2 className="card-header-title">TCMB Merkez Bankası Resmi Günlük Kurları</h2>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#FCE782' }}>
          {tcmbDate ? `Bülten Tarihi: ${tcmbDate}` : 'T.C. Merkez Bankası'}
        </span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="price-table" aria-label="TCMB resmi günlük döviz kurları">
          <thead>
            <tr>
              <th style={{ textAlign: 'left', paddingLeft: 14 }}>Döviz Cinsi</th>
              <th style={{ textAlign: 'right' }}>Döviz Alış</th>
              <th style={{ textAlign: 'right' }}>Döviz Satış</th>
              <th className="hide-mobile" style={{ textAlign: 'right', borderLeft: '1px solid var(--border)' }}>Efektif Alış</th>
              <th className="hide-mobile" style={{ textAlign: 'right', paddingRight: 14 }}>Efektif Satış</th>
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.code}>
                <td style={{ paddingLeft: 14 }}>
                  <span className="price-name">{r.code}</span>{' '}
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({r.name})</span>
                </td>
                <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <span className="price-buy">{fmt(r.forexBuying)} ₺</span>
                </td>
                <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <span className="price-sell">{fmt(r.forexSelling)} ₺</span>
                </td>
                <td className="hide-mobile" style={{ textAlign: 'right', whiteSpace: 'nowrap', borderLeft: '1px solid var(--border)' }}>
                  <span className="price-buy">{fmt(r.banknoteBuying)} ₺</span>
                </td>
                <td className="hide-mobile" style={{ textAlign: 'right', whiteSpace: 'nowrap', paddingRight: 14 }}>
                  <span className="price-sell">{fmt(r.banknoteSelling)} ₺</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ padding: '10px 16px', background: 'var(--bg-table-h)', borderTop: '1px solid var(--border)', fontSize: 11.5, color: 'var(--text-muted)' }}>
        * T.C. Merkez Bankası (TCMB) resmi göstergeleri her iş günü TSİ 15:30 itibarıyla otomatik güncellenir; fatura ve resmi muhasebe işlemlerinde kullanılır.
      </div>
    </section>
  );
}
