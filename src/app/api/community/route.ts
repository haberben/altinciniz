import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

export const dynamic = 'force-dynamic';

interface CommunityComment {
  id: string;
  author: string;
  text: string;
  sentiment: 'up' | 'flat' | 'down';
  createdAt: string;
}

interface CommunityState {
  votes: { up: number; flat: number; down: number };
  comments: CommunityComment[];
}

const STORE_PATH = path.join(os.tmpdir(), 'altinciniz-community-v1.json');

const DEFAULT_STATE: CommunityState = {
  votes: { up: 0, flat: 0, down: 0 },
  comments: [],
};

function readStore(): CommunityState {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
      if (parsed?.votes && Array.isArray(parsed?.comments)) {
        return parsed;
      }
    }
  } catch {
    // ignore file read error
  }
  return { votes: { ...DEFAULT_STATE.votes }, comments: [] };
}

function writeStore(state: CommunityState) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(state), 'utf8');
  } catch {
    // ignore ephemeral write failure
  }
}

function hasSpamOrLinks(text: string): boolean {
  return /(https?:\/\/|www\.|\.com|\.net|t\.me|whatsapp)/i.test(text);
}

export async function GET() {
  const state = readStore();
  return NextResponse.json(state, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const state = readStore();

    if (body?.action === 'vote') {
      const choice = body.choice as 'up' | 'flat' | 'down';
      if (!['up', 'flat', 'down'].includes(choice)) {
        return NextResponse.json({ error: 'Geçersiz oy seçeneği' }, { status: 400 });
      }
      state.votes[choice] = (state.votes[choice] || 0) + 1;
      writeStore(state);
      return NextResponse.json(state);
    }

    if (body?.action === 'comment') {
      const author = String(body.author || 'Yatırımcı').replace(/[<>]/g, '').trim().slice(0, 32) || 'Yatırımcı';
      const text = String(body.text || '').replace(/[<>]/g, '').trim().slice(0, 280);
      const sentiment = (['up', 'flat', 'down'].includes(body.sentiment) ? body.sentiment : 'flat') as 'up' | 'flat' | 'down';

      if (text.length < 5) {
        return NextResponse.json({ error: 'Yorum en az 5 karakter olmalıdır.' }, { status: 400 });
      }
      if (hasSpamOrLinks(text) || hasSpamOrLinks(author)) {
        return NextResponse.json({ error: 'Yorumlarda bağlantı veya reklam paylaşımı yapılamaz.' }, { status: 400 });
      }

      const item: CommunityComment = {
        id: String(Date.now()),
        author,
        text,
        sentiment,
        createdAt: new Intl.DateTimeFormat('tr-TR', {
          timeZone: 'Europe/Istanbul',
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date()),
      };

      state.comments = [item, ...state.comments].slice(0, 40);
      writeStore(state);
      return NextResponse.json(state);
    }

    return NextResponse.json({ error: 'Bilinmeyen işlem' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'İstek işlenemedi' }, { status: 400 });
  }
}
