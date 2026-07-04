# REFUTE-ME — versão real (multiplayer de verdade)

Isso é diferente do `index.html` que você já testou: aqui existe um **banco de dados compartilhado** de verdade. Se você responder um desafio, seu amigo vê essa resposta aparecer (a página atualiza sozinha a cada 4 segundos).

O que tem nessa primeira versão (propositalmente enxuta, pra validar o núcleo antes de portar o resto):
- Dizer seu nome (fica salvo no seu navegador, identifica suas respostas)
- Lista de desafios (vem do banco, 5 desafios de exemplo já cadastrados)
- Entrar num desafio, ver as respostas de todo mundo, mandar a sua

O que **ainda não** está aqui (fica pra próxima etapa, depois de validar isso): Duelo de Argumentação, Comunidade, skills/missões, XP na tela, Duelo de IAs. A base de dados já foi desenhada pra crescer pra isso — mas construir tudo de uma vez sem testar o núcleo primeiro é receita pra retrabalho.

---

## Passo 1 — Criar o banco (Supabase, grátis)

1. Crie uma conta em **https://supabase.com**
2. Clique em **New Project** (escolha uma senha de banco qualquer, guarde ela)
3. Espere uns 2 minutos o projeto terminar de provisionar
4. No menu lateral, vá em **SQL Editor** → **New query**
5. Abra o arquivo `schema.sql` deste pacote, copie todo o conteúdo, cole no editor, clique em **Run**
6. Isso cria as tabelas e já insere os 5 desafios de exemplo

## Passo 2 — Pegar as chaves do projeto

1. No painel do Supabase, vá em **Project Settings → API**
2. Copie a **Project URL** e a **anon public key**

## Passo 3 — Subir o código

1. Crie uma conta em **https://github.com** (se não tiver) e um repositório novo
2. Suba todos os arquivos deste pacote pro repositório (menos `node_modules`, que nem existe aqui)
3. Crie uma conta em **https://vercel.com** entrando com o GitHub
4. **Add New → Project**, escolha esse repositório
5. Antes de clicar em Deploy, abra **Environment Variables** e adicione:
   - `NEXT_PUBLIC_SUPABASE_URL` → a Project URL que você copiou
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → a anon public key que você copiou
6. Clique em **Deploy**

Em 1-2 minutos você tem uma URL real, tipo `https://refute-me.vercel.app`, com banco de dados compartilhado por trás.

## Testando

Abra o link em duas abas diferentes (ou manda pro seu amigo). Cada um entra com um nome diferente, um responde um desafio, o outro vê a resposta aparecer sozinha em poucos segundos.

## Rodando localmente (se quiser mexer no código antes de subir)

```
npm install
cp .env.example .env.local
# edite .env.local com suas chaves do Supabase
npm run dev
```

Abre em `http://localhost:3000`.
