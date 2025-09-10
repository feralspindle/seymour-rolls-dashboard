import { getOverview } from '@/lib/queries';
import OverviewCards from '@/components/OverviewCards';
import Leaderboard from '@/components/Leaderboard';
import SuccessTrend from '@/components/SuccessTrend';
import Filters from '@/components/Filters';

export default async function Page({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const game = await searchParams;
  const gameId = game.Id;
  const data = await getOverview({ gameId });

  return (
    <main className="space-y-8">
      <Filters />
      <OverviewCards overall={data.overall} />
      <div className="grid md:grid-cols-2 gap-6">
        <Leaderboard rows={data.leaderboard} />
        <SuccessTrend rows={data.rows} />
      </div>
    </main>
  );
}
