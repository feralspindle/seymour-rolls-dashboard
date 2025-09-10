'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function Filters() {
  const router = useRouter();
  const sp = useSearchParams();
  const [gameId, setGameId] = useState(sp.get('gameId') || '');

  return (
    <div className="flex items-end gap-3">
      <div>
        <label className="block text-sm opacity-80 mb-1">Game ID</label>
        <input value={gameId}
          onChange={e=>setGameId(e.target.value)}
          className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 w-64" placeholder="e.g. Miami By Night: Blood War"/>
      </div>
      <button
        onClick={()=>router.push(`/?${new URLSearchParams({ gameId }).toString()}`)}
        className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500"
      >Apply</button>
    </div>
  );
}
