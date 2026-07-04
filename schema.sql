-- Rode isso uma vez no SQL Editor do seu projeto Supabase (Supabase > SQL Editor > New query)

create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  xp int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists challenges (
  id text primary key,
  category text not null,
  title text not null,
  description text not null,
  difficulty text not null,
  xp int not null default 20,
  creator_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  challenge_id text not null references challenges(id) on delete cascade,
  player_name text not null,
  type text not null default 'resposta', -- 'resposta' | 'contra-argumento'
  body text not null,
  votes int not null default 0,
  reply_to uuid references answers(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Habilita acesso público de leitura/escrita simples (adequado pra um teste entre amigos;
-- numa versão maior isso seria trocado por regras de segurança por usuário autenticado)
alter table players enable row level security;
alter table challenges enable row level security;
alter table answers enable row level security;

create policy "public read players" on players for select using (true);
create policy "public insert players" on players for insert with check (true);
create policy "public update players" on players for update using (true);

create policy "public read challenges" on challenges for select using (true);
create policy "public insert challenges" on challenges for insert with check (true);

create policy "public read answers" on answers for select using (true);
create policy "public insert answers" on answers for insert with check (true);
create policy "public update answers" on answers for update using (true);

-- Seed inicial de desafios (poucos, pra validar o loop; dá pra adicionar mais depois)
insert into challenges (id, category, title, description, difficulty, xp, creator_name) values
('c01', 'Programação', 'Minha query SQL demora 40 segundos para rodar', 'Tenho uma consulta com três JOINs em uma tabela de 5 milhões de linhas. Sem índice adequado, o plano de execução está fazendo full scan.', 'média', 120, 'Marina Costa'),
('c02', 'Programação', 'Minha API está com timeout em 20% das requisições', 'Sob carga moderada, uma em cada cinco chamadas excede 10 segundos.', 'média', 110, 'Thiago Alves'),
('c03', 'Educação', 'Qual a diferença entre estudar e decorar?', 'Sinto que decoro tudo pra prova e esqueço em uma semana.', 'fácil', 25, 'Camila Rocha'),
('c04', 'Negócios', 'O que significa ROI?', 'Aparece em toda apresentação de investimento e eu só balanço a cabeça.', 'fácil', 25, 'Marina Costa'),
('c05', 'Psicologia', 'O que é o efeito impostor (síndrome do impostor)?', 'Sinto isso no trabalho e queria entender melhor.', 'fácil', 25, 'Rafael Souza')
on conflict (id) do nothing;
