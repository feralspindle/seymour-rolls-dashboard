import RollsTable from '@/components/RollsTable';
import { getOverview } from '@/lib/queries';

export default async function Table({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const gameId = searchParams.gameId;
  const data = await getOverview({ gameId });
  return <RollsTable rows={data.rows} />;
}
