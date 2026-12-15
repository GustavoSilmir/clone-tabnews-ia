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

Ainda não há testes nem lint configurados.

## Estrutura

- `app/layout.js`: layout raiz (`lang="pt-BR"`) e metadados, com o título "Em construção"
- `app/page.js`: página "Em construção", com o total de conteúdos do TabNews lido da API pública a cada acesso
- `app/confetti.js`: componente cliente da animação de confete (`react-confetti`)
- `app/globals.css`: estilos globais

## Estado atual

O projeto é só um esqueleto. Nenhuma funcionalidade do TabNews foi implementada ainda: não há banco de dados, API, autenticação, posts nem comentários.
