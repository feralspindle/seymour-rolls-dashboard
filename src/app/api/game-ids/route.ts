import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

export async function GET() {
  const sb = supabaseServer();

  // grab all non-null game_ids (distinct not supported in sb?)
  // TODO figure out why select distinct not working
  const { data, error } = await sb
    .from('dice_rolls')
    .select('game_id')
    .not('game_id', 'is', null)
    .order('game_id', { ascending: true })
    .limit(5000);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const gameIds = [...new Set((data || []).map(r => r.game_id).filter(Boolean))] as string[];
  return NextResponse.json({ gameIds });
}
