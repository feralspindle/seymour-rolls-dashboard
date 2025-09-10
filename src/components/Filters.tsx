'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Filters() {
  const router = useRouter();
  const sp = useSearchParams();

  const qpGameId = sp.get('gameId') || '';
  const [gameIds, setGameIds] = useState<string[]>([]);
  const [selected, setSelected] = useState(qpGameId);

  // fetch available game IDs
  useEffect(() => {
    let alive = true;
    fetch('/api/game-ids')
      .then(r => r.json())
      .then(j => { if (alive) setGameIds(j.gameIds || []); })
      .catch(() => { if (alive) setGameIds([]); });
    return () => { alive = false; };
  }, []);

  const apply = (value: string) => {
    if (!value) {
      router.push('/');
      return;
    }
    router.push(`/game/${encodeURIComponent(value)}`);
  };

  return (
    <div className="flex items-end gap-3">
      <div>
        <label className="block text-sm opacity-80 mb-1">Game</label>
        <select
          className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 w-80"
          value={selected}
          onChange={(e) => { /* setSelected(e.target.value);*/ apply(e.target.value); }}
        >
          <option value="">All games</option>
          {gameIds.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
