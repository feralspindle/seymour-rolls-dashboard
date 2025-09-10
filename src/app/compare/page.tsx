import PlayerCompare from '@/components/PlayerCompare';
import { getOverview } from '@/lib/queries';

export default async function Compare({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const gameId = searchParams.gameId;
  const data = await getOverview({ gameId });
  return <PlayerCompare rows={data.rows} />;
}
