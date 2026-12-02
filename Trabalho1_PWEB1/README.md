# Câmara Municipal de Picos

Aplicação web da Câmara Municipal de Picos, convertida em Single-Page Application (SPA), com navegação sem recarregamento de página.

## Tecnologias utilizadas

- **Vite**: bundler e servidor de desenvolvimento. Compila o projeto e oferece atualização instantânea durante o desenvolvimento.
- **React**: framework JavaScript. A interface é dividida em componentes reutilizáveis (Header, Footer, páginas etc.).
- **React Router**: roteamento client-side, que permite navegar entre as páginas sem recarregar o site.
- **Bootstrap**: framework CSS usado para o layout e os componentes visuais, complementado por CSS próprio.
- **ESLint**: linter, que aponta erros e más práticas no código.
- **Prettier**: formatter, que padroniza a formatação do código.
- **Fetch API**: comunicação assíncrona (GET) para carregar os dados em JSON de `frontend/public/data/`.
- **localStorage, sessionStorage e cookies**: armazenamento no navegador para tema, tamanho da fonte, favoritos, busca, rascunhos, sessão do painel e preferências de visita.

## Como executar

Pré-requisito: Node.js 18 ou superior.

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Comandos disponíveis

Todos são executados dentro da pasta `frontend`.

| Comando | Descrição |
|---|---|
| `npm install` | Instala as dependências listadas no `package.json`. Necessário apenas na primeira vez (ou quando as dependências mudarem). |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite, com atualização automática da página a cada alteração no código. |
| `npm run build` | Gera a versão otimizada para produção na pasta `dist/` (código minificado e agrupado). Serve também para verificar se o projeto compila sem erros. |
| `npm run preview` | Sobe um servidor local para testar a versão gerada pelo `build`. Deve ser executado depois de `npm run build`. |
| `npm run lint` | Executa o ESLint em todo o projeto e lista erros e más práticas no código, sem alterar nenhum arquivo. |
| `npm run format` | Executa o Prettier e reescreve os arquivos de `src/` (`.js`, `.jsx` e `.css`) com a formatação padronizada. |

## Acesso ao painel administrativo

Em `/login`, use:

- Usuário: `admin`
- Senha: `123456`