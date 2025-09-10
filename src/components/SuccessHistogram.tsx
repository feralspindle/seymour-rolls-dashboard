'use client';
import { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = [
  '#60a5fa', // blue-400
  '#f87171', // red-400
  '#34d399', // green-400
  '#fbbf24', // amber-400
  '#a78bfa', // violet-400
  '#f472b6', // pink-400
  '#D6B588' // tan (needed one more)
];

type Row = {
  id: string;
  user_name: string | null;
  successes: number | null;
};

type Props = { rows: Row[] };

// Build bins 0..10 with a "10+" overflow
function makeBins(maxBin = 10) {
  const labels = Array.from({ length: maxBin + 1 }, (_, i) => String(i)).concat([`${maxBin}+`]);
  const index = new Map(labels.map((l, i) => [l, i]));
  return { labels, index };
}

export default function SuccessHistogram({ rows }: Props) {
  const players = useMemo(
    () => Array.from(new Set(rows.map(r => (r.user_name || 'Unknown')))).sort(),
    [rows]
  );
  const [playerFilter, setPlayerFilter] = useState<string>('All players');
  const [stacked, setStacked] = useState<boolean>(false);
  const [normalize, setNormalize] = useState<boolean>(false);

  // Decide dynamic max bin (cap at 10+ but extend if your game rolls huge pools)
  const observedMax = useMemo(() => {
    const m = rows.reduce((acc, r) => Math.max(acc, r.successes ?? 0), 0);
    return Math.min(Math.max(6, m), 10); // between 6 and 10
  }, [rows]);

  const { labels, index } = useMemo(() => makeBins(observedMax), [observedMax]);

  // Compute dataset
  const data = useMemo(() => {
    const byPlayer: Record<string, number[]> = {};
    const ensure = (p: string) => (byPlayer[p] ||= new Array(labels.length).fill(0));

    rows.forEach(r => {
      if (r.successes == null) return;
      const p = r.user_name || 'Unknown';
      const bucket = Math.min(r.successes, observedMax);
      const key = bucket === observedMax ? `${observedMax}+` : String(bucket);
      const idx = index.get(key)!;
      ensure(p)[idx] += 1;
      ensure('All players')[idx] += 1;
    });

    // Convert to recharts rows
    const chartRows = labels.map((lab, i) => {
      const row: Record<string, number | string> = { bin: lab };
      if (stacked) {
        // include all players as separate series
        players.forEach(p => {
          let v = (byPlayer[p]?.[i] ?? 0);
          if (normalize) {
            const total = (byPlayer[p] || []).reduce((a,b)=>a+b, 0) || 1;
            v = +(v / total * 100).toFixed(2);
          }
          row[p] = v;
        });
      } else {
        // single series (All players or selected)
        const pick = playerFilter === 'All players' ? 'All players' : playerFilter;
        let v = (byPlayer[pick]?.[i] ?? 0);
        if (normalize) {
          const total = (byPlayer[pick] || []).reduce((a,b)=>a+b, 0) || 1;
          v = +(v / total * 100).toFixed(2);
        }
        row['count'] = v;
      }
      return row;
    });

    return { chartRows, byPlayer };
  }, [rows, labels, index, players, playerFilter, stacked, normalize, observedMax]);

  const barKeys = stacked ? players : ['count'];

  return (
    <div className="rounded-xl border border-neutral-800 p-4">
      <div className="flex flex-wrap items-end gap-3 mb-4">
        <div className="flex flex-col">
          <label className="text-xs opacity-70 mb-1">Player</label>
          <select
            className="bg-neutral-900 border border-neutral-800 rounded px-2 py-1"
            value={playerFilter}
            onChange={e=>setPlayerFilter(e.target.value)}
            disabled={stacked}
          >
            <option>All players</option>
            {players.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={stacked} onChange={e=>setStacked(e.target.checked)} />
          Stacked by player
        </label>

        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={normalize} onChange={e=>setNormalize(e.target.checked)} />
          {stacked ? 'Normalize each player (%)' : 'Normalize selection (%)'}
        </label>

        <div className="text-xs opacity-70 ml-auto">
          Bins: 0, 1, …, {observedMax}, {observedMax}+
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.chartRows}>
            <XAxis dataKey="bin" />
            <YAxis allowDecimals={false} tickFormatter={(v)=>normalize ? `${v}%` : String(v)} />
            <Tooltip formatter={(v: any) => normalize ? `${v}%` : v} />
            {stacked ? (
              barKeys.map((k, i) => <Bar
      key={k}
      dataKey={k}
      stackId="a"
      fill={COLORS[i % COLORS.length]}
      radius={[4,4,0,0]}   // rounded top corners
    />)
            ) : (
              <Bar dataKey="count" fill="#60a5fa" radius={[4,4,0,0]} />
            )}
            {stacked ? <Legend /> : null}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
