import { getMarketData } from '@/lib/api';
import { LiveMarketProvider } from '@/components/LiveMarketContext';
import LiveBoardScreen from '@/components/LiveBoardScreen';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tam Ekran Canlı Altın ve Döviz Panosu (Kuyumcu Ekranı)',
  description:
    'Kuyumcular, ofisler ve yatırımcılar için tam ekran, reklamsız, saniyesinde güncellenen canlı altın ve döviz ekranı.',
  alternates: { canonical: '/ekran' },
};

export default async function FullscreenBoardPage() {
  const marketData = await getMarketData();

  return (
    <LiveMarketProvider initialData={marketData} pollIntervalMs={5000}>
      <LiveBoardScreen />
    </LiveMarketProvider>
  );
}
