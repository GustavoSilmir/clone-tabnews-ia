# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br) (site brasileiro de conteúdo e discussão sobre programação e tecnologia), implementado com agentes de IA.

## Stack

- Next.js 16 (App Router) e React 19
- JavaScript puro, sem TypeScript
- npm

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run lint`: roda o ESLint (`eslint.config.mjs`, com `eslint-config-next/core-web-vitals` e `eslint-config-prettier`)
- `npm run format`: formata os arquivos com o Prettier (config padrão; `.agents`, `.claude`, `skills-lock.json` e `package-lock.json` ficam de fora pelo `.prettierignore`)
- `npm run format:check`: confere a formatação sem alterar arquivos

O `npm install` ativa, pelo script `prepare`, o hook de pre-commit do Husky (`.husky/pre-commit`), que roda o lint-staged nos arquivos em stage: `eslint --fix --max-warnings=0` e `prettier --write` nos `.js`/`.jsx`/`.mjs`/`.cjs`, e `prettier --write --ignore-unknown` nos demais. As correções automáticas entram no commit; erros de lint, avisos do ESLint e arquivos que o Prettier não consegue ler bloqueiam o commit. A configuração do lint-staged fica no `package.json`.

Nos pull requests, o workflow do GitHub Actions `.github/workflows/linting.yaml` roda `npm run lint -- --max-warnings=0` e `npm run format:check` em jobs separados ("ESLint" e "Prettier"), com o Node LTS.

Ainda não há testes configurados.

## Estrutura

- `app/layout.js`: layout raiz (`lang="pt-BR"`) e metadados, com o título "Em construção"
- `app/page.js`: página "Em construção", com o total de conteúdos do TabNews lido da API pública a cada acesso
- `app/confetti.js`: componente cliente da animação de confete (`react-confetti`)
- `app/globals.css`: estilos globais

## Estado atual

O projeto é só um esqueleto. Nenhuma funcionalidade do TabNews foi implementada ainda: não há banco de dados, API, autenticação, posts nem comentários.
