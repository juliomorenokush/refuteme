import { supabase } from '../../../../lib/supabaseClient';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('answers')
      .select('*')
      .eq('challenge_id', id)
      .order('created_at', { ascending: true });

    if (error) { res.status(500).json({ error: error.message }); return; }
    res.status(200).json(data);
    return;
  }

  if (req.method === 'POST') {
    const { playerName, body, type, replyTo } = req.body;

    if (!playerName || !body || body.trim().length < 15) {
      res.status(400).json({ error: 'Nome e resposta (mínimo 15 caracteres) são obrigatórios.' });
      return;
    }

    const { data, error } = await supabase
      .from('answers')
      .insert({
        challenge_id: id,
        player_name: playerName,
        body: body.trim(),
        type: type || 'resposta',
        reply_to: replyTo || null
      })
      .select()
      .single();

    if (error) { res.status(500).json({ error: error.message }); return; }

    // Garante que o jogador existe e dá XP pela contribuição
    await supabase.from('players').upsert({ name: playerName }, { onConflict: 'name', ignoreDuplicates: false });
    const { data: player } = await supabase.from('players').select('xp').eq('name', playerName).single();
    if (player) {
      const gained = type === 'contra-argumento' ? 30 : 40;
      await supabase.from('players').update({ xp: player.xp + gained }).eq('name', playerName);
    }

    res.status(201).json(data);
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
