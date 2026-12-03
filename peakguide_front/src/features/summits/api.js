import { supabase } from '../../lib/supabaseClient';

export async function readSummits(userId) {
  const { data, error } = await supabase.from('personal_summits').select('peak_id').eq('user_id', userId);
  if (error) throw error;
  return new Set(data.map(row => row.peak_id));
}

export async function setSummit(userId, peakId, marked) {
  const table = supabase.from('personal_summits');
  const result = marked
    ? await table.upsert({ user_id: userId, peak_id: peakId }, { onConflict: 'user_id,peak_id', ignoreDuplicates: true })
    : await table.delete().eq('user_id', userId).eq('peak_id', peakId);
  if (result.error) throw result.error;
}
