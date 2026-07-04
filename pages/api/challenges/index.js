import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { data: challenges, error } = await supabase
    .from('challenges')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  const { data: answers } = await supabase.from('answers').select('challenge_id');
  const counts = {};
  (answers || []).forEach((a) => {
    counts[a.challenge_id] = (counts[a.challenge_id] || 0) + 1;
  });

  const withCounts = challenges.map((c) => ({ ...c, answerCount: counts[c.id] || 0 }));
  res.status(200).json(withCounts);
}
