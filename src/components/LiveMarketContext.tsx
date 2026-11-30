'use client';

import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import type { MarketResponse } from '@/lib/api';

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

  useEffect(() => {
    setMarket(initialData);
  }, [initialData]);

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
    // Sayfa/PWA açılır açılmaz anında taze veri çek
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
