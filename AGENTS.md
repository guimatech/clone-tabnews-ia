# Instruções do projeto

## Contexto

O **Clone TabNews IA** é inspirado no TabNews e explora recursos de inteligência
artificial em uma aplicação de conteúdo e comunidade.

## Stack e estrutura

- Next.js 16 com App Router, React e JavaScript.
- A interface e os textos voltados ao usuário devem estar em português do
  Brasil.
- `app/layout.js` define o layout raiz, metadados e estilos globais.
- `app/page.js` implementa a página inicial.
- `app/globals.css` contém os estilos globais e da página inicial.
- `app/confetti.js` encapsula a animação de confetes no cliente.

## Convenções de implementação

- Prefira Server Components. Use `"use client"` apenas onde houver interação ou
  APIs do navegador e mantenha essa fronteira no menor componente possível.
- Mantenha as mudanças simples e focadas; evite dependências, abstrações e
  alterações não necessárias para a tarefa.
- Em chamadas externas, verifique o status HTTP e valide os dados recebidos.
  Defina explicitamente o cache e a revalidação conforme a atualidade necessária.
- Preserve a animação de confetes, salvo solicitação explícita para removê-la.
- Use HTML semântico e preserve acessibilidade, metadados e comportamento
  responsivo.
- Não altere nem corrija problemas preexistentes fora do escopo solicitado.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia o servidor de produção.
- `npm run lint`: verifica o código com ESLint e as regras do Next.js.
- `npm run format`: formata os arquivos incluídos na configuração do Prettier.
- `npm run format:check`: verifica a formatação sem modificar arquivos.
- `npm test`: gera o build de produção e verifica a home e uma rota inexistente
  por HTTP.

Após mudanças de código, execute os comandos de lint, formatação e build
adequados ao escopo.

## Pull requests

- Use `.github/pull_request_template.md` como padrão para a descrição de todos
  os pull requests. Preserve as seções e sua ordem, preencha os campos
  obrigatórios e mantenha os comentários de orientação do modelo.
- Escreva o título e a descrição do pull request como o título e o corpo
  desejados para o commit de Squash Merge na `main`. Integre alterações à
  `main` sempre usando Squash Merge.
