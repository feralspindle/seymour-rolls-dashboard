'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import type { RollRow } from '@/lib/queries';

export default function SuccessTrend({ rows }: { rows: RollRow[] }) {
  const series = rows
    .filter(r => r.mode === 'success' && typeof r.successes === 'number' && r.ts_iso)
    .map(r => ({ t: new Date(r.ts_iso!), successes: r.successes! }))
    .sort((a,b)=> a.t.getTime() - b.t.getTime())
    .map(d => ({ time: format(d.t, 'MM-dd HH:mm'), successes: d.successes }));

  return (
    <div className="rounded-xl border border-neutral-800 p-4">
      <h3 className="font-semibold mb-3">Successes Over Time</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series}>
            <XAxis dataKey="time" hide />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="successes" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
