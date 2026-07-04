import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function ChallengePage() {
  const router = useRouter();
  const { id } = router.query;
  const [name, setName] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setName(typeof window !== 'undefined' ? localStorage.getItem('refuteme_name') : null);
  }, []);

  useEffect(() => {
    if (!id) return;
    load();
    const interval = setInterval(load, 4000); // polling simples: verifica novidades a cada 4s
    return () => clearInterval(interval);
  }, [id]);

  function load() {
    fetch(`/api/challenges/${id}/answers`).then((r) => r.json()).then((data) => {
      if (Array.isArray(data)) setAnswers(data);
    });
  }

  async function submit() {
    if (!name) { alert('Volta pra tela inicial e diz seu nome primeiro.'); return; }
    if (text.trim().length < 15) { alert('Escreve um pouco mais (mínimo 15 caracteres).'); return; }
    setSending(true);
    const res = await fetch(`/api/challenges/${id}/answers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerName: name, body: text, type: 'resposta' })
    });
    setSending(false);
    if (res.ok) { setText(''); load(); }
  }

  return (
    <main style={styles.wrap}>
      <a href="/" style={{ color: '#9BA3B2', fontSize: 12, textDecoration: 'none' }}>&larr; Voltar</a>
      <h2 style={{ fontFamily: 'Rajdhani, sans-serif', margin: '10px 0 20px' }}>Desafio</h2>

      <div style={styles.card}>
        <textarea
          style={styles.textarea}
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Sua resposta aqui (mínimo 15 caracteres)"
        />
        <button style={styles.btnPrimary} onClick={submit} disabled={sending}>
          {sending ? 'Enviando...' : 'Enviar resposta'}
        </button>
      </div>

      <h3 style={{ fontSize: 13, color: '#9BA3B2', textTransform: 'uppercase', margin: '24px 0 10px' }}>Respostas ({answers.length})</h3>
      <div style={{ display: 'grid', gap: 10 }}>
        {answers.map((a) => (
          <div key={a.id} style={styles.answerCard}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#E8A33D', marginBottom: 6 }}>{a.player_name}</div>
            <div style={{ fontSize: 13.5 }}>{a.body}</div>
          </div>
        ))}
        {answers.length === 0 && <p style={{ color: '#5C6273', fontSize: 12.5 }}>Ninguém respondeu ainda. Atualiza a cada 4s automaticamente.</p>}
      </div>
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 640, margin: '0 auto', padding: '40px 20px', fontFamily: 'Inter, sans-serif', color: '#ECEEF2', background: '#0B0D12', minHeight: '100vh' },
  card: { background: '#12151C', border: '1px solid #262B36', borderRadius: 12, padding: 16 },
  textarea: { width: '100%', background: '#191D26', border: '1px solid #262B36', borderRadius: 8, color: '#ECEEF2', padding: 10, marginBottom: 10, fontFamily: 'Inter, sans-serif', fontSize: 13.5 },
  btnPrimary: { background: 'linear-gradient(135deg,#F4B860,#E8A33D)', color: '#241A08', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' },
  answerCard: { background: '#12151C', border: '1px solid #262B36', borderRadius: 10, padding: 14 }
};
