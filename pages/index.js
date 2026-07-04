import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('refuteme_name') : null;
    if (stored) setSavedName(stored);
    fetch('/api/challenges').then((r) => r.json()).then((data) => {
      setChallenges(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  function handleEnter() {
    if (!name.trim()) return;
    localStorage.setItem('refuteme_name', name.trim());
    setSavedName(name.trim());
  }

  if (!savedName) {
    return (
      <main style={styles.wrap}>
        <h1 style={styles.title}>REFUTE-ME</h1>
        <p style={styles.sub}>Como você quer ser chamado? Isso identifica suas respostas pros outros jogadores.</p>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
        />
        <button style={styles.btnPrimary} onClick={handleEnter}>Entrar</button>
      </main>
    );
  }

  return (
    <main style={styles.wrap}>
      <h1 style={styles.title}>REFUTE-ME</h1>
      <p style={styles.sub}>Olá, {savedName}. Desafios compartilhados — qualquer resposta aparece pra todo mundo.</p>
      {loading && <p style={{ color: '#9BA3B2' }}>Carregando...</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {challenges.map((c) => (
          <Link key={c.id} href={`/challenge/${c.id}`} style={styles.card}>
            <div style={{ fontSize: 11, color: '#E8A33D', marginBottom: 6 }}>{c.category} · {c.difficulty} · +{c.xp} XP</div>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: '#9BA3B2' }}>{c.answerCount} respostas · criado por {c.creator_name}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}

const styles = {
  wrap: { maxWidth: 640, margin: '0 auto', padding: '40px 20px', fontFamily: 'Inter, sans-serif', color: '#ECEEF2', background: '#0B0D12', minHeight: '100vh' },
  title: { fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, background: 'linear-gradient(135deg,#F4B860,#E8A33D)', WebkitBackgroundClip: 'text', color: 'transparent', fontSize: 32 },
  sub: { color: '#9BA3B2', fontSize: 14, marginBottom: 20 },
  input: { display: 'block', width: '100%', padding: 12, borderRadius: 8, border: '1px solid #262B36', background: '#191D26', color: '#ECEEF2', marginBottom: 10, fontSize: 14 },
  btnPrimary: { background: 'linear-gradient(135deg,#F4B860,#E8A33D)', color: '#241A08', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' },
  card: { display: 'block', background: '#12151C', border: '1px solid #262B36', borderRadius: 12, padding: 16, textDecoration: 'none', color: '#ECEEF2' }
};
