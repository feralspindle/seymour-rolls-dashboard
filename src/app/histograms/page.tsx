import { getSuccessRows } from '@/lib/queries';
import SuccessHistogram from '@/components/SuccessHistogram';
import Filters from '@/components/Filters';

export default async function HistogramsPage({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const gameId = searchParams.gameId;
  const rows = await getSuccessRows({ gameId });

  return (
    <main className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Success Histograms</h2>
      </div>
      <Filters />
      {rows.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 p-6 text-sm opacity-80">
          No success-type rolls found{gameId ? <> for <b>{gameId}</b></> : null}.
        </div>
      ) : (
        <SuccessHistogram rows={rows} />
      )}
    </main>
  );
}
