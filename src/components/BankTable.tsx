'use client';

import { useState } from 'react';
import type { BankItem } from '@/lib/api';

type BankTab = 'gold' | 'usd' | 'eur';

interface Props {
  banks: BankItem[];
  bankUsd?: BankItem[];
  bankEur?: BankItem[];
  defaultTab?: BankTab;
}

export default function BankTable({ banks, bankUsd = [], bankEur = [], defaultTab = 'gold' }: Props) {
  const [tab, setTab] = useState<BankTab>(defaultTab);

  const fmt = (p: number, dec: number) =>
    new Intl.NumberFormat('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(p);

  const activeList = tab === 'usd' ? bankUsd : tab === 'eur' ? bankEur : banks;
  const dec = tab === 'gold' ? 2 : 4;
  const validBanks = (activeList || []).filter((b) => b.selling > 0 && b.buying > 0);

  if (!banks?.length && !bankUsd?.length && !bankEur?.length) return null;

  return (
    <div id="bankalar" className="card" style={{ overflow: 'hidden' }}>
      <div className="tab-list">
        <button type="button" onClick={() => setTab('gold')} className={`tab-btn${tab === 'gold' ? ' active' : ''}`}>
          Banka Gram Altın
        </button>
        {bankUsd.length > 0 && (
          <button type="button" onClick={() => setTab('usd')} className={`tab-btn${tab === 'usd' ? ' active' : ''}`}>
            Banka Dolar (USD)
          </button>
        )}
        {bankEur.length > 0 && (
          <button type="button" onClick={() => setTab('eur')} className={`tab-btn${tab === 'eur' ? ' active' : ''}`}>
            Banka Euro (EUR)
          </button>
        )}
        <div className="hide-mobile" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', paddingRight: 16 }}>
          <span style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(255,255,255,0.72)', letterSpacing: '0.05em' }}>
            EN DÜŞÜK MAKASA GÖRE SIRALI
          </span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="price-table" aria-label={`Bankalar arası ${tab} fiyatları ve makas karşılaştırması`}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', paddingLeft: 14 }}>Banka / Kurum</th>
              <th style={{ textAlign: 'right' }}>Alış</th>
              <th style={{ textAlign: 'right' }}>Satış</th>
              <th style={{ textAlign: 'right', borderLeft: '1px solid var(--border)', paddingRight: 14 }}>Makas</th>
            </tr>
          </thead>
          <tbody>
            {validBanks.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)', fontSize: 13 }}>
                  Bu sekme için banka verisi şu anda güncelleniyor.
                </td>
              </tr>
            ) : (
              validBanks.map((bank, i) => (
                <tr key={`${tab}-${bank.name}`}>
                  <td style={{ paddingLeft: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span className="price-name">{bank.name}</span>
                      {i === 0 && <span className="badge-up">En Dar Makas</span>}
                      {bank.updateTime && <span className="price-time hide-mobile">{bank.updateTime}</span>}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <span className="price-buy">{fmt(bank.buying, dec)} ₺</span>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <span className="price-sell">{fmt(bank.selling, dec)} ₺</span>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap', borderLeft: '1px solid var(--border)', fontSize: 12.5, fontWeight: 700, color: i === 0 ? 'var(--up)' : '#b91c1c', paddingRight: 14 }}>
                    {fmt(bank.spread, dec)} ₺
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div style={{ padding: '10px 16px', background: 'var(--bg-table-h)', borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
        * Bankalar arası alış-satış makası mesai saatleri dışında genişleyebilir. İşlem öncesi kendi banka ekranınızı kontrol ediniz.
      </div>
    </div>
  );
}
