# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br) feito para o [curso.dev](https://curso.dev) utilizando agentes de IA. O TabNews é um site de conteúdo sobre programação e tecnologia, com publicações, comentários e votação ("TabCoins").

## Tecnologias

- Next.js com App Router
- React
- PostgreSQL, rodando no Docker em desenvolvimento e no CI
- JavaScript (sem TypeScript)
- npm

## Comandos

- `npm install`: instala as dependências
- `cp .env.example .env.development`: cria as credenciais do banco local (só na primeira vez)
- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: sobe o banco local, faz o build, sobe o servidor, roda os testes com Vitest e desliga o servidor (o banco continua ligado)
- `docker compose up -d --wait`: sobe o banco local (Postgres), com as credenciais do `.env.development`
- `docker compose down`: desliga o banco local, mantendo os dados

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de dados de verdade, sem mocks.
- Os testes ficam em `tests/`, no mesmo caminho da rota. Exemplo: `app/api/v1/status/route.js` é testada em `tests/api/v1/status.test.js`.
