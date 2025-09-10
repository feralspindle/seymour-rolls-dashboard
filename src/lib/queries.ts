import { addDays, formatISO } from 'date-fns';
import { supabaseServer } from './supabase/server';

export type SuccessRow = {
  id: string;
  user_name: string | null;
  ts_iso: string | null;
  successes: number | null;
  mode: 'success' | 'sum' | null;
  game_id: string | null;
};

export type RollRow = {
  id: string;
  game_id: string | null;
  user_name: string | null;
  ts_iso: string | null;
  mode: 'sum' | 'success' | null;
  notation: string | null;
  total: number | null;
  successes: number | null;
  faces: number[] | null;
};

export async function getOverview(params: {
  gameId?: string;
  from?: Date | null;  // allow null to mean "no lower bound"
  to?: Date | null;    // allow null to mean "no upper bound"
}) {
  const sb = supabaseServer();

  // If no dates passed, do "all time" instead of last 30 days
  const from = params.from ?? null;
  const to   = params.to   ?? null;

  let q = sb.from('dice_rolls').select('*', { count: 'exact' });

  // Game filter (keep exact match if yours is clean/unique)
  if (params.gameId && params.gameId.trim()) {
    q = q.eq('game_id', params.gameId.trim());
    // or, looser matching:
    // q = q.ilike('game_id', `%${params.gameId.trim()}%`);
  }

  // Time filters — include rows where ts_iso is NULL
  if (from) q = q.or(`ts_iso.gte.${formatISO(from)},ts_iso.is.null`);
  if (to)   q = q.lte('ts_iso', formatISO(to));

  // Add a stable order so results render deterministically
  q = q.order('ts_iso', { ascending: true }).limit(5000);

  const { data, error } = await q;
  if (error) {
    // Fail soft to avoid “spinning” UI
    console.error('[getOverview] Supabase error:', error);
    return { rows: [], leaderboard: [], overall: { totalRolls: 0, successRolls: 0, avgSuccessesPerSuccessRoll: 0 } };
  }

  // Basic rollups (client-side for simplicity)
  const byPlayer = new Map<string, { rolls: number; avg: number; successes: number; successRate: number; modeCounts: Record<string, number> }>();
  let successRolls = 0, successHits = 0;

  data.forEach(r => {
    const name = r.user_name || 'Unknown';
    const s = byPlayer.get(name) || { rolls: 0, avg: 0, successes: 0, successRate: 0, modeCounts: {} };
    s.rolls += 1;
    if (r.mode === 'success' && typeof r.successes === 'number') {
      successRolls += 1;
      successHits += r.successes;
      s.successes += r.successes;
    }
    s.avg = s.successes / (successRolls || 1);
    s.modeCounts[r.mode || 'unknown'] = (s.modeCounts[r.mode || 'unknown'] || 0) + 1;
    byPlayer.set(name, s);
  });

  const leaderboard = [...byPlayer.entries()]
    .map(([user, v]) => ({ user, rolls: v.rolls, avgSuccesses: Number(v.avg.toFixed(2)) }))
    .sort((a,b)=> b.avgSuccesses - a.avgSuccesses);

  return {
    rows: data as RollRow[],
    leaderboard,
    overall: {
      totalRolls: data.length,
      successRolls,
      avgSuccessesPerSuccessRoll: successRolls ? +(successHits / successRolls).toFixed(2) : 0,
    }
  };
}

export async function getSuccessRows(params: { gameId?: string }) {
  const sb = supabaseServer();

  let q = sb
    .from('dice_rolls')
    .select('id,user_name,ts_iso,successes,mode,game_id')
    .eq('mode', 'success')
    .not('successes', 'is', null)
    .order('ts_iso', { ascending: true })
    .limit(10000);

  if (params.gameId && params.gameId.trim()) {
    q = q.eq('game_id', params.gameId.trim());
    // If you prefer partial matching, swap for:
    // q = q.ilike('game_id', `%${params.gameId.trim()}%`);
  }

  const { data, error } = await q;
  if (error) {
    console.error('[getSuccessRows] Supabase error:', error);
    return [] as SuccessRow[];
  }
  return (data || []) as SuccessRow[];
}