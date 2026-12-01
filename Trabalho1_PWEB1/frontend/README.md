# Câmara Municipal de Picos

Aplicação React com Vite para o site da Câmara Municipal de Vereadores de Picos.

## Executar

Dentro da pasta `frontend`:

```powershell
npm.cmd install
npm.cmd run dev
```

O servidor será exibido no terminal.

## Comandos

- `npm.cmd run dev`: inicia a aplicação React.
- `npm.cmd run build`: gera o build de produção.
- `npm.cmd run preview`: inicia o preview do build.
- `npm.cmd run lint`: executa o ESLint.
- `npm.cmd run format`: formata os arquivos JavaScript, JSX e CSS.

## Estrutura

- `src/App.jsx`: componentes e rotas da SPA.
- `src/main.jsx`: ponto de entrada da aplicação React.
- Bootstrap 5: biblioteca CSS importada pela aplicação.
- `public/data`: dados JSON usados pela Fetch API.
- `../css`: estilos compartilhados do projeto.
- `../imgs`: imagens compartilhadas do projeto.

## Dados

Notícias e projetos são atualizados com respostas `fetch` de arquivos JSON.
Os lançamentos do tesouro são importados uma vez para o `localStorage`, sem
substituir os lançamentos já cadastrados. Tema, cookies, mensagens e login
também utilizam o armazenamento do navegador.
