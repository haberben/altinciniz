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

interface CommunityComment {
  id: string;
  author: string;
  text: string;
  sentiment: 'up' | 'flat' | 'down';
  createdAt: string;
}

interface Votes {
  up: number;
  flat: number;
  down: number;
}

const POLL_KEY = 'altinciniz_voted_v2';

export default function CommunityForum({ threads }: { threads: QAThread[] }) {
  const [selectedCat, setSelectedCat] = useState<string>('Tümü');
  const [pollChoice, setPollChoice] = useState<'up' | 'flat' | 'down' | null>(null);
  const [votes, setVotes] = useState<Votes>({ up: 0, flat: 0, down: 0 });
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [sentiment, setSentiment] = useState<'up' | 'flat' | 'down'>('up');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const savedVote = localStorage.getItem(POLL_KEY) as 'up' | 'flat' | 'down' | null;
      if (savedVote) setPollChoice(savedVote);
    } catch {
      // ignore
    }

    fetch('/api/community')
      .then((r) => r.json())
      .then((data) => {
        if (data?.votes) setVotes(data.votes);
        if (Array.isArray(data?.comments)) setComments(data.comments);
      })
      .catch(() => {});
  }, []);

  const totalVotes = votes.up + votes.flat + votes.down;
  const pct = (n: number) => (totalVotes > 0 ? Math.round((n / totalVotes) * 100) : 0);

  const vote = async (choice: 'up' | 'flat' | 'down') => {
    if (pollChoice) return;
    setPollChoice(choice);
    try {
      localStorage.setItem(POLL_KEY, choice);
    } catch {
      // ignore
    }
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'vote', choice }),
      });
      const data = await res.json();
      if (data?.votes) setVotes(data.votes);
    } catch {
      // ignore
    }
  };

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || commentText.trim().length < 5) {
      setStatusMsg('Lütfen en az 5 karakterlik bir yorum veya soru yazın.');
      return;
    }
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'comment',
          author: authorName || 'Yatırımcı',
          text: commentText,
          sentiment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(data?.error || 'Yorum gönderilemedi.');
      } else {
        if (Array.isArray(data?.comments)) setComments(data.comments);
        setCommentText('');
        setStatusMsg('Yorumunuz paylaşıldı.');
      }
    } catch {
      setStatusMsg('Bağlantı hatası oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  const categories = ['Tümü', ...Array.from(new Set(threads.map((t) => t.category)))];
  const visibleThreads = selectedCat === 'Tümü' ? threads : threads.filter((t) => t.category === selectedCat);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Canlı Piyasa Yön Anketi */}
      <section className="card" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={18} color="#D4AF37" aria-hidden="true" />
            <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Piyasa Beklenti Anketi — Gram Altın Ne Yönde Gider?
            </h2>
          </div>
          <span className="badge-gold">Toplam Oy: {totalVotes}</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '0 0 14px' }}>
          Ziyaretçi görüşünü paylaşın ve canlı dağılımı görün (yatırım tavsiyesi değildir).
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {[
            { id: 'up' as const, label: '▲ Yükseliş Bekliyorum', activeBg: 'var(--up-bg)', activeColor: 'var(--up)', count: votes.up },
            { id: 'flat' as const, label: '● Yatay Seyir', activeBg: 'var(--gold-bg)', activeColor: 'var(--gold-dark)', count: votes.flat },
            { id: 'down' as const, label: '▼ Düşüş Bekliyorum', activeBg: 'var(--down-bg)', activeColor: 'var(--down)', count: votes.down },
          ].map((opt) => {
            const active = pollChoice === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(pollChoice)}
                onClick={() => vote(opt.id)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  border: active ? `2px solid ${opt.activeColor}` : '1px solid var(--border-strong)',
                  background: active ? opt.activeBg : 'var(--bg-table-h)',
                  color: active ? opt.activeColor : 'var(--text-primary)',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: pollChoice ? 'default' : 'pointer',
                  textAlign: 'center',
                  display: 'grid',
                  gap: 4,
                }}
              >
                <span>{opt.label}</span>
                {totalVotes > 0 && (
                  <span style={{ fontSize: 11, fontWeight: 800 }}>
                    %{pct(opt.count)} ({opt.count} oy)
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Canlı Ziyaretçi Yorum & Tartışma Alanı */}
      <section className="card" style={{ padding: '20px 22px', display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Canlı Piyasa Yorumları &amp; Yatırımcı Tartışma Alanı
        </h2>

        <form onSubmit={submitComment} style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 10 }}>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Adınız / Takma Ad (Örn: Mehmet)"
              maxLength={32}
              aria-label="Adınız"
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13 }}
            />
            <select
              value={sentiment}
              onChange={(e) => setSentiment(e.target.value as 'up' | 'flat' | 'down')}
              aria-label="Beklenti yönü"
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13, fontWeight: 600 }}
            >
              <option value="up">Görüş: Yükseliş ▲</option>
              <option value="flat">Görüş: Yatay ●</option>
              <option value="down">Görüş: Düşüş ▼</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Altın piyasası hakkındaki sorunuzu veya yorumunuzu yazın (bağlantı yasaktır)..."
              maxLength={280}
              aria-label="Yorumunuz"
              style={{ flex: '1 1 260px', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-page)', fontSize: 13.5 }}
            />
            <button
              type="submit"
              disabled={submitting}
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
              {submitting ? 'Gönderiliyor...' : 'Yorum Gönder'}
            </button>
          </div>
          {statusMsg && (
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-dark)', margin: 0 }}>{statusMsg}</p>
          )}
        </form>

        {comments.length === 0 ? (
          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-table-h)', border: '1px solid var(--border)', fontSize: 13, color: 'var(--text-muted)' }}>
            Henüz yeni yorum yok. İlk piyasa yorumunu veya sorunuzu yukarıdan paylaşabilirsiniz.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {comments.map((c) => (
              <div key={c.id} style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--bg-table-h)', border: '1px solid var(--border)', display: 'grid', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-primary)' }}>{c.author}</span>
                    <span className={c.sentiment === 'up' ? 'badge-up' : c.sentiment === 'down' ? 'badge-down' : 'badge-gold'}>
                      {c.sentiment === 'up' ? '▲ Yükseliş' : c.sentiment === 'down' ? '▼ Düşüş' : '● Yatay'}
                    </span>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.createdAt}</span>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>{c.text}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Editoryal Soru & Cevap Başlıkları */}
      <section className="card" style={{ padding: '20px 22px', display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquare size={18} color="#1b2f52" aria-hidden="true" />
            <h2 style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Sık Sorulan Yatırımcı Konuları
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
    </div>
  );
}
