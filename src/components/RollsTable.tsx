import type { RollRow } from '@/lib/queries';

export default function RollsTable({ rows }: { rows: RollRow[] }) {
  return (
    <div className="rounded-xl border border-neutral-800 p-4 overflow-auto">
      <h3 className="font-semibold mb-3">Rolls</h3>
      <table className="w-full text-sm">
        <thead className="opacity-70">
          <tr>
            <th className="text-left">Time</th>
            <th className="text-left">Player</th>
            <th className="text-left">Mode</th>
            <th className="text-left">Notation</th>
            <th className="text-right">Total</th>
            <th className="text-right">Successes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.id} className="border-t border-neutral-800">
              <td className="py-2">{r.ts_iso ? new Date(r.ts_iso).toLocaleString() : ''}</td>
              <td className="py-2">{r.user_name || 'Unknown'}</td>
              <td className="py-2">{r.mode || ''}</td>
              <td className="py-2">{r.notation || ''}</td>
              <td className="py-2 text-right">{r.total ?? ''}</td>
              <td className="py-2 text-right">{r.successes ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
