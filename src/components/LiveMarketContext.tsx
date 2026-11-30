'use client';

import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import type { MarketResponse } from '@/lib/api';
import { formatAssetPrice } from '@/lib/assets';

interface LiveMarketContextValue {
  market: MarketResponse;
  isSyncing: boolean;
  lastTickMs: number;
  refreshNow: () => void;
}

const LiveMarketContext = createContext<LiveMarketContextValue | null>(null);

export function LiveMarketProvider({
  initialData,
  pollIntervalMs = 5000,
  children,
}: {
  initialData: MarketResponse;
  pollIntervalMs?: number;
  children: React.ReactNode;
}) {
  const [market, setMarket] = useState<MarketResponse>(initialData);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastTickMs, setLastTickMs] = useState<number>(() => Date.now());
  const inFlightRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    setMarket(initialData);
  }, [initialData]);

  // Tarayıcı sekme başlığında ALTINCINIZ + anlık Gram Altın fiyatını canlı tut
  useEffect(() => {
    if (typeof document === 'undefined' || !market?.items?.length) return;
    const gram = market.items.find((i) => i.slug === 'gram-altin');
    if (!gram) return;

    const gramText = formatAssetPrice(gram.priceSelling, gram);
    const slugFromPath = pathname && pathname !== '/' ? pathname.replace(/^\//, '') : '';
    const currentAsset = slugFromPath ? market.items.find((i) => i.slug === slugFromPath) : undefined;

    if (pathname === '/') {
      document.title = `ALTINCINIZ · Gram: ${gramText} | Canlı Altın Fiyatları`;
    } else if (currentAsset && currentAsset.slug !== 'gram-altin') {
      document.title = `ALTINCINIZ · ${currentAsset.name}: ${formatAssetPrice(currentAsset.priceSelling, currentAsset)} | Gram: ${gramText}`;
    } else {
      const pageLabel =
        pathname === '/hesaplama'
          ? 'Altın Hesaplama'
          : pathname === '/zekat-hesaplama'
            ? 'Zekat Hesaplama'
            : pathname === '/birikim-hesaplama'
              ? 'Birikim Simülatörü'
              : pathname === '/ekonomi-takvimi'
                ? 'Ekonomi Takvimi'
                : pathname === '/widget'
                  ? 'Canlı Widget'
                  : pathname === '/makaleler'
                    ? 'Makaleler'
                    : pathname === '/tcmb-kurlari'
                      ? 'TCMB Kurları'
                      : pathname === '/karsilastirma'
                        ? 'Altın Kıyaslama'
                        : pathname === '/ekran'
                          ? 'Tam Ekran Piyasa'
                          : pathname.startsWith('/sehir/')
                        ? 'Şehir Fiyatları'
                        : 'Canlı Altın';
      document.title = `ALTINCINIZ · Gram: ${gramText} | ${pageLabel}`;
    }
  }, [market, pathname]);

  const fetchLatest = useCallback(async () => {
    if (inFlightRef.current) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;

    inFlightRef.current = true;
    setIsSyncing(true);
    try {
      const res = await fetch(`/api/market?t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (!res.ok) return;
      const fresh: MarketResponse = await res.json();
      if (fresh?.items?.length) {
        setMarket(fresh);
        setLastTickMs(Date.now());
      }
    } catch {
      // Sessizce mevcut veriyi koru
    } finally {
      inFlightRef.current = false;
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLatest();

    const interval = setInterval(fetchLatest, pollIntervalMs);

    const handleWakeup = () => {
      if (document.visibilityState !== 'hidden') {
        fetchLatest();
      }
    };

    document.addEventListener('visibilitychange', handleWakeup);
    window.addEventListener('focus', handleWakeup);
    window.addEventListener('pageshow', handleWakeup);
    window.addEventListener('online', handleWakeup);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleWakeup);
      window.removeEventListener('focus', handleWakeup);
      window.removeEventListener('pageshow', handleWakeup);
      window.removeEventListener('online', handleWakeup);
    };
  }, [fetchLatest, pollIntervalMs]);

  return (
    <LiveMarketContext.Provider value={{ market, isSyncing, lastTickMs, refreshNow: fetchLatest }}>
      {children}
    </LiveMarketContext.Provider>
  );
}

export function useLiveMarket(fallback?: MarketResponse): LiveMarketContextValue {
  const ctx = useContext(LiveMarketContext);
  if (ctx) return ctx;
  if (fallback) {
    return {
      market: fallback,
      isSyncing: false,
      lastTickMs: 0,
      refreshNow: () => {},
    };
  }
  throw new Error('useLiveMarket must be used inside LiveMarketProvider');
}
