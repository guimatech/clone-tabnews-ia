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
- `app/api/v1/status/route.js` fornece métricas do banco de dados.
- `app/globals.css` contém os estilos globais e da página inicial.
- `app/confetti.js` encapsula a animação de confetes no cliente.
- `tests/` contém os testes E2E das rotas.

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
- Ao alterar a stack, os comandos, a infraestrutura local ou as convenções do
  projeto, verifique se este arquivo precisa ser atualizado.
- Toda rota deve ter um teste E2E que acesse o servidor real; rotas que usam o
  banco devem ser testadas contra um PostgreSQL real, sem mocks.
- Os testes em `tests/` usam as regras recomendadas do plugin oficial
  `@vitest/eslint-plugin`.
- Use `snake_case` para os nomes dos campos em respostas JSON das APIs.
- Agrupe dependências de status em `dependencies` e identifique cada serviço
  pelo nome, como `dependencies.database`.
- Ao relatar mudanças, apresente um resumo estruturado, liste os arquivos
  alterados com o motivo de cada mudança e informe os testes e seus resultados.
  Para novas rotas, mostre também o contrato da resposta HTTP/JSON.
- Use emojis ou ícones com moderação para destacar seções e resultados nos
  relatórios no chat.
- Ao relatar uma PR no chat, inclua uma tabela dos checks com o resultado e o
  motivo de cada sucesso ou falha.
- Inclua nos relatórios a seção `Decisões para você revisar:`; liste as decisões
  que precisam da aprovação do usuário ou informe que não há nenhuma pendente.

## Banco de dados local

- O PostgreSQL 19.0 é executado pelo Docker Compose definido em `compose.yaml`.
- `docker compose up -d` inicia o banco; `docker compose down` o interrompe.
- Os dados persistem no volume `postgres_data`; não remova o volume sem
  autorização explícita.
- As credenciais locais e `DATABASE_URL` ficam em `.env.development`, ignorado
  pelo Git. Nunca versione esse arquivo.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia o servidor de produção.
- `npm run lint`: verifica o código com ESLint e as regras do Next.js.
- `npm run format`: formata os arquivos incluídos na configuração do Prettier.
- `npm run format:check`: verifica a formatação sem modificar arquivos.
- `npm test`: gera o build de produção e executa os testes E2E contra o servidor
  e o PostgreSQL reais. Inicie o banco local com `docker compose up -d`.

Após mudanças de código, execute os comandos de lint, formatação e build
adequados ao escopo.

## Pull requests

- Siga o GitHub Flow: comece sempre na `main` atualizada com
  `git pull --ff-only origin main`, crie uma branch a partir dela e abra um PR
  quando a alteração estiver pronta.
- Após o merge do PR, apague a branch remota e a branch local. Não mantenha
  branches já integradas à `main`.
- Use `.github/pull_request_template.md` como padrão para a descrição de todos
  os pull requests. Preserve as seções e sua ordem, preencha os campos
  obrigatórios e mantenha os comentários de orientação do modelo.
- Omita seções opcionais sem conteúdo; inclua títulos como `Capturas de tela` e
  `Referências` quando houver material relevante.
- Se a PR contiver falhas intencionais, inclua na descrição um aviso em uma
  seção `Quebras de propósito`, explicando cada uma.
- Escreva o título e a descrição do pull request como o título e o corpo
  desejados para o commit de Squash Merge na `main`. Integre alterações à
  `main` sempre usando Squash Merge.
