import { NextRequest, NextResponse } from 'next/server';

type RangeKey = '1d' | '5d' | '1mo' | '3mo' | '6mo' | '1y';

const RANGE_CONF: Record<RangeKey, { range: string; interval: string; ttl: number }> = {
  '1d': { range: '1d', interval: '15m', ttl: 60 },
  '5d': { range: '5d', interval: '1h', ttl: 120 },
  '1mo': { range: '1mo', interval: '1d', ttl: 300 },
  '3mo': { range: '3mo', interval: '1d', ttl: 300 },
  '6mo': { range: '6mo', interval: '1d', ttl: 600 },
  '1y': { range: '1y', interval: '1wk', ttl: 600 },
};

const GOLD_FACTORS: Record<string, number> = {
  'gram-altin': 1,
  'has-altin': 1,
  '22-ayar-bilezik': 0.916,
  '18-ayar-altin': 0.75,
  '14-ayar-altin': 0.585,
  'ceyrek-altin': 1.6065,
  'ceyrek-eski': 1.6065,
  'yarim-altin': 3.213,
  'yarim-eski': 3.213,
  'tam-altin': 6.426,
  'tam-eski': 6.426,
  'cumhuriyet-altini': 6.615,
  'ata-altin': 6.615,
  'resat-altin': 6.6,
  'hamit-altin': 6.6,
  'besli-ata': 33.075,
  'gremse-altin': 16.065,
  'ikibucuk-altin': 16.065,
};

const DIRECT_SYMBOLS: Record<string, { symbol: string; divideByOns?: boolean; multiplyUsd?: boolean }> = {
  'altin-ons': { symbol: 'GC=F' },
  'gumus-ons': { symbol: 'SI=F' },
  gumus: { symbol: 'SI=F', divideByOns: true, multiplyUsd: true },
  'gram-platin': { symbol: 'PL=F', divideByOns: true, multiplyUsd: true },
  'gram-paladyum': { symbol: 'PA=F', divideByOns: true, multiplyUsd: true },
  dolar: { symbol: 'USDTRY=X' },
  euro: { symbol: 'EURTRY=X' },
  sterlin: { symbol: 'GBPTRY=X' },
  'isvicre-frangi': { symbol: 'CHFTRY=X' },
  'suudi-riyali': { symbol: 'SARTRY=X' },
  'kanada-dolari': { symbol: 'CADTRY=X' },
  'avustralya-dolari': { symbol: 'AUDTRY=X' },
};

async function fetchYahooSeries(symbol: string, range: string, interval: string, ttl: number) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    next: { revalidate: ttl },
    signal: AbortSignal.timeout(3500),
  });
  if (!res.ok) return null;
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  const timestamps: number[] = result?.timestamp || [];
  const closes: (number | null)[] = result?.indicators?.quote?.[0]?.close || [];
  const out: { t: number; v: number }[] = [];
  for (let i = 0; i < timestamps.length; i++) {
    const val = closes[i];
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      out.push({ t: timestamps[i], v: val });
    }
  }
  return out;
}

function formatLabel(unixSec: number, range: RangeKey): string {
  const d = new Date(unixSec * 1000);
  if (range === '1d') {
    return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(d);
  }
  if (range === '5d') {
    return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(d);
  }
  return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', year: range === '1y' || range === '6mo' ? '2-digit' : undefined }).format(d);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug') || 'gram-altin';
  const rawRange = (searchParams.get('range') || '1mo') as RangeKey;
  const range: RangeKey = rawRange in RANGE_CONF ? rawRange : '1mo';
  const conf = RANGE_CONF[range];

  try {
    let points: { t: number; label: string; price: number }[] = [];

    if (slug in GOLD_FACTORS) {
      const factor = GOLD_FACTORS[slug];
      const [goldPts, usdPts] = await Promise.all([
        fetchYahooSeries('GC=F', conf.range, conf.interval, conf.ttl),
        fetchYahooSeries('USDTRY=X', conf.range, conf.interval, conf.ttl),
      ]);
      if (goldPts?.length && usdPts?.length) {
        let uIdx = 0;
        points = goldPts.map((gp) => {
          while (uIdx + 1 < usdPts.length && usdPts[uIdx + 1].t <= gp.t) {
            uIdx++;
          }
          const usdVal = usdPts[uIdx].v;
          const price = Number(((gp.v / 31.1035) * usdVal * factor).toFixed(2));
          return { t: gp.t, label: formatLabel(gp.t, range), price };
        });
      }
    } else if (slug in DIRECT_SYMBOLS) {
      const cfg = DIRECT_SYMBOLS[slug];
      if (cfg.multiplyUsd) {
        const [metalPts, usdPts] = await Promise.all([
          fetchYahooSeries(cfg.symbol, conf.range, conf.interval, conf.ttl),
          fetchYahooSeries('USDTRY=X', conf.range, conf.interval, conf.ttl),
        ]);
        if (metalPts?.length && usdPts?.length) {
          let uIdx = 0;
          points = metalPts.map((mp) => {
            while (uIdx + 1 < usdPts.length && usdPts[uIdx + 1].t <= mp.t) {
              uIdx++;
            }
            const base = cfg.divideByOns ? mp.v / 31.1035 : mp.v;
            const price = Number((base * usdPts[uIdx].v).toFixed(2));
            return { t: mp.t, label: formatLabel(mp.t, range), price };
          });
        }
      } else {
        const directPts = await fetchYahooSeries(cfg.symbol, conf.range, conf.interval, conf.ttl);
        if (directPts?.length) {
          points = directPts.map((dp) => ({
            t: dp.t,
            label: formatLabel(dp.t, range),
            price: Number(dp.v.toFixed(4)),
          }));
        }
      }
    }

    if (!points.length) {
      return NextResponse.json({ points: [], min: 0, max: 0, changePct: 0 });
    }

    const values = points.map((p) => p.price);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const first = values[0];
    const last = values[values.length - 1];
    const changePct = first > 0 ? Number((((last - first) / first) * 100).toFixed(2)) : 0;

    return NextResponse.json(
      {
        slug,
        range,
        points,
        min,
        max,
        changePct,
      },
      {
        headers: {
          'Cache-Control': `public, s-maxage=${conf.ttl}, stale-while-revalidate=${conf.ttl * 2}`,
        },
      }
    );
  } catch {
    return NextResponse.json({ points: [], min: 0, max: 0, changePct: 0 });
  }
}
