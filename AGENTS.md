# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br) (site brasileiro de conteúdo e discussão sobre programação e tecnologia), implementado com agentes de IA.

## Stack

- Next.js 16 (App Router) e React 19
- JavaScript puro, sem TypeScript
- Node.js 26, fixado no `engines.node` do `package.json` (lido pelo CI) e no `.nvmrc` (lido pelo `nvm use`); ao trocar a versão, altere os dois
- npm
- PostgreSQL 19.0 no Docker, só para o ambiente local

## Regras

- Toda rota (página ou API) precisa de um teste E2E em `tests/`, que faz requisições HTTP ao servidor de verdade e usa o banco de verdade, sem mocks. A rota e o teste entram na mesma mudança.
- Siga o GitHub Flow: nunca faça commit direto na `main`. Atualize a `main` local (`git switch main && git pull --ff-only`), crie a branch a partir dela e abra um pull request para a `main`. Depois do merge, apague a branch local e a remota.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run lint`: roda o ESLint (`eslint.config.mjs`, com `js/recommended` do `@eslint/js`, `eslint-config-next/core-web-vitals`, `eslint-config-prettier` e, nos arquivos `tests/**/*.test.mjs`, as regras recomendadas do `@vitest/eslint-plugin`; em toda a pasta `tests/`, `vitest/no-restricted-vi-methods` bloqueia mocks, como `vi.mock`, `vi.fn` e `vi.spyOn`)
- `npm run format`: formata os arquivos com o Prettier (config padrão; `.agents`, `.claude`, `skills-lock.json` e `package-lock.json` ficam de fora pelo `.prettierignore`)
- `npm run format:check`: confere a formatação sem alterar arquivos
- `npm test`: sobe o Postgres local, faz o build de produção e roda os testes do Vitest (`vitest.config.mjs`) contra ele
- `docker compose up -d --wait`: sobe o Postgres local e espera ele aceitar conexões
- `docker compose down`: para o Postgres e mantém os dados (com `-v`, apaga também os dados)

O Postgres local (`compose.yaml`) atende em `localhost:5432` e lê as credenciais do `.env.development`, que o Next.js também carrega no `npm run dev`. O `npm start` não carrega esse arquivo: nele, a `DATABASE_URL` ou as variáveis `POSTGRES_*` precisam vir do ambiente. Usuário, senha e nome do banco só são aplicados quando o volume é criado: para trocá-los depois, recrie o banco com `docker compose down -v`, o que apaga os dados.

Quando a `DATABASE_URL` existe, ela tem prioridade sobre as variáveis `POSTGRES_*`, inclusive nos testes. Com ela, a conexão usa SSL e valida o certificado; para um banco sem SSL, acrescente `?sslmode=disable` à URL. No Preview da Vercel, a `DATABASE_URL` aponta para um Postgres do Neon.

O `npm install` ativa, pelo script `prepare`, o hook de pre-commit do Husky (`.husky/pre-commit`), que roda o lint-staged nos arquivos em stage: `eslint --fix --max-warnings=0` e `prettier --write` nos `.js`/`.jsx`/`.mjs`/`.cjs`, e `prettier --write --ignore-unknown` nos demais. As correções automáticas entram no commit; erros de lint, avisos do ESLint e arquivos que o Prettier não consegue ler bloqueiam o commit. A configuração do lint-staged fica no `package.json`.

Nos pull requests, o workflow do GitHub Actions `.github/workflows/linting.yaml` roda `npm run lint -- --max-warnings=0` e `npm run format:check` em jobs separados ("ESLint" e "Prettier"), e o `.github/workflows/tests.yaml` roda `npm test` (job "Vitest"), todos com a versão do Node.js definida no `package.json`.

Os testes ficam em `tests/` e fazem requisições HTTP reais ao build de produção. O `tests/global-setup.mjs` sobe o `next start` numa porta livre antes dos testes e desliga o servidor no fim, mesmo quando algum teste falha. O `vitest.config.mjs` carrega o `.env.development`, então os testes e o servidor usam o Postgres local, inclusive no GitHub Actions. O `npx vitest run` sozinho só serve quando o banco está no ar e já existe um build atualizado em `.next`. A home espera a API pública do TabNews (até 8 s), então o `testTimeout` é de 20 s. Com o `expect.requireAssertions` ativo, um teste que termina sem executar nenhum `expect` falha.

## Estrutura

- `app/layout.js`: layout raiz (`lang="pt-BR"`) e metadados, com o título "Em construção"
- `app/page.js`: página "Em construção", com o total de conteúdos do TabNews lido da API pública a cada acesso
- `app/confetti.js`: componente cliente da animação de confete (`react-confetti`)
- `app/globals.css`: estilos globais
- `app/api/v1/status/route.js`: `GET /api/v1/status`, com a data e a hora atuais e a versão, o máximo de conexões e as conexões abertas do banco; responde 503 se o banco não atender
- `infra/database.js`: pool de conexões com o Postgres (`pg`) configurado pela `DATABASE_URL` ou pelas variáveis `POSTGRES_*`, e a função `query`
- `compose.yaml`: serviço `database`, com o Postgres local
- `.env.development`: credenciais do Postgres local
- `tests/pages.test.mjs`: testa que a home responde 200 com "Em construção" e que um endereço inexistente responde 404
- `tests/api/v1/status/get.test.mjs`: testa o `GET /api/v1/status` comparando a resposta com o banco

## Estado atual

O projeto é só um esqueleto. A única rota de API é a `/api/v1/status`, que consulta o Postgres. Nenhuma funcionalidade do TabNews foi implementada ainda: não há tabelas, autenticação, posts nem comentários.
