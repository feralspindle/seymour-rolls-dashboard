'use client';
import { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { RollRow } from '@/lib/queries';

export default function PlayerCompare({ rows }: { rows: RollRow[] }) {
  const players = useMemo(()=>[...new Set(rows.map(r=>r.user_name || 'Unknown'))], [rows]);
  const [a, setA] = useState(players[0] || '');
  const [b, setB] = useState(players[1] || '');

  const stats = (name:string) => {
    const rs = rows.filter(r => (r.user_name || 'Unknown') === name);
    const succ = rs.filter(r=>r.mode==='success' && typeof r.successes==='number');
    const avg = succ.length ? succ.reduce((s,r)=>s+(r.successes||0),0)/succ.length : 0;
    return { name, rolls: rs.length, successRolls: succ.length, avg: +avg.toFixed(2) };
  };
  const sa = stats(a), sb = stats(b);
  const data = [
    { metric: 'Rolls', [a]: sa.rolls, [b]: sb.rolls },
    { metric: 'Success Rolls', [a]: sa.successRolls, [b]: sb.successRolls },
    { metric: 'Avg Successes', [a]: sa.avg, [b]: sb.avg },
  ];

  return (
    <div className="rounded-xl border border-neutral-800 p-4">
      <div className="flex gap-3 items-end mb-3">
        <div>
          <label className="block text-xs opacity-70">Player A</label>
          <select value={a} onChange={e=>setA(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded px-2 py-1">
            {players.map(p=><option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs opacity-70">Player B</label>
          <select value={b} onChange={e=>setB(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded px-2 py-1">
            {players.map(p=><option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="metric" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey={a} />
            <Bar dataKey={b} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
