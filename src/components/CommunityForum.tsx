'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, TrendingUp, HelpCircle } from 'lucide-react';

export interface QAThread {
  id: string;
  category: string;
  question: string;
  answer: string;
  relatedHref: string;
  relatedLabel: string;
}

const POLL_KEY = 'altinciniz_market_poll_v1';
const NOTES_KEY = 'altinciniz_community_notes_v1';

export default function CommunityForum({ threads }: { threads: QAThread[] }) {
  const [selectedCat, setSelectedCat] = useState<string>('Tümü');
  const [pollChoice, setPollChoice] = useState<'up' | 'flat' | 'down' | null>(null);
  const [questionText, setQuestionText] = useState('');
  const [userQuestions, setUserQuestions] = useState<{ id: string; text: string; date: string }[]>([]);

  useEffect(() => {
    try {
      const savedVote = localStorage.getItem(POLL_KEY) as 'up' | 'flat' | 'down' | null;
      if (savedVote) setPollChoice(savedVote);
      const savedNotes = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
      if (Array.isArray(savedNotes)) setUserQuestions(savedNotes);
    } catch {
      // ignore storage errors
    }
  }, []);

  const vote = (choice: 'up' | 'flat' | 'down') => {
    setPollChoice(choice);
    try {
      localStorage.setItem(POLL_KEY, choice);
    } catch {
      // ignore
    }
  };

  const addQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionText.trim();
    if (trimmed.length < 6) return;
    const next = [
      {
        id: String(Date.now()),
        text: trimmed,
        date: new Intl.DateTimeFormat('tr-TR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date()),
      },
      ...userQuestions,
    ].slice(0, 10);
    setUserQuestions(next);
    setQuestionText('');
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const categories = ['Tümü', ...Array.from(new Set(threads.map((t) => t.category)))];
  const visibleThreads = selectedCat === 'Tümü' ? threads : threads.filter((t) => t.category === selectedCat);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Piyasa Yön Anketi */}
      <section className="card" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <TrendingUp size={18} color="#D4AF37" aria-hidden="true" />
          <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            Piyasa Beklenti Nabzı — Gram Altın Bu Hafta Ne Yönde Gider?
          </h2>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '0 0 14px' }}>
          Kendi piyasa öngörünüzü işaretleyin (yalnızca kişisel takip anketidir, yatırım tavsiyesi değildir).
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {[
            { id: 'up' as const, label: '▲ Yükseliş Bekliyorum', activeBg: 'var(--up-bg)', activeColor: 'var(--up)' },
            { id: 'flat' as const, label: '● Yatay Seyir Bekliyorum', activeBg: 'var(--gold-bg)', activeColor: 'var(--gold-dark)' },
            { id: 'down' as const, label: '▼ Düşüş / Düzeltme Bekliyorum', activeBg: 'var(--down-bg)', activeColor: 'var(--down)' },
          ].map((opt) => {
            const active = pollChoice === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => vote(opt.id)}
                style={{
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: active ? `2px solid ${opt.activeColor}` : '1px solid var(--border-strong)',
                  background: active ? opt.activeBg : 'var(--bg-table-h)',
                  color: active ? opt.activeColor : 'var(--text-primary)',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {pollChoice && (
          <p style={{ fontSize: 12, color: 'var(--up)', fontWeight: 700, margin: '10px 0 0' }}>
            ✓ Tercihiniz kaydedildi. Güncel alım-satım makaslarını ana sayfadan canlı takip edebilirsiniz.
          </p>
        )}
      </section>

      {/* Soru & Cevap Forum Başlıkları */}
      <section className="card" style={{ padding: '20px 22px', display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquare size={18} color="#1b2f52" aria-hidden="true" />
            <h2 style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Yatırımcı Soru &amp; Cevap Konuları
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCat(c)}
                className={`preset-btn${selectedCat === c ? ' active' : ''}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {visibleThreads.map((t) => (
            <article
              key={t.id}
              style={{
                padding: '16px 18px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'var(--bg-table-h)',
                display: 'grid',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge-gold">{t.category}</span>
                <Link href={t.relatedHref} style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-dark)', textDecoration: 'none' }}>
                  {t.relatedLabel} →
                </Link>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                <HelpCircle size={15} color="#997815" aria-hidden="true" />
                {t.question}
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                {t.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Kişisel Not / Soru Ekleme */}
      <section className="card" style={{ padding: '20px 22px', display: 'grid', gap: 12 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Kendi Yatırım Notunuzu veya Sorunuzu Kaydedin
        </h2>
        <form onSubmit={addQuestion} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Örn: 20 gr 22 ayar bilezik hedef fiyat notu veya merak ettiğiniz soru..."
            aria-label="Soru veya yatırım notu"
            style={{
              flex: '1 1 240px',
              padding: '10px 14px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
              color: 'var(--text-primary)',
              fontSize: 13.5,
            }}
          />
          <button
            type="submit"
            style={{
              background: 'var(--bg-header)',
              color: '#FCE782',
              border: 'none',
              borderRadius: 8,
              padding: '10px 18px',
              fontSize: 13,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Not Ekle
          </button>
        </form>

        {userQuestions.length > 0 && (
          <div style={{ display: 'grid', gap: 8 }}>
            {userQuestions.map((uq) => (
              <div key={uq.id} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid var(--gold-border)', background: 'var(--gold-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{uq.text}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{uq.date}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
