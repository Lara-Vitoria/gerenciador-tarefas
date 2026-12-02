# Gerenciador de Tarefas

Aplicação web para gerenciamento de tarefas, desenvolvida como desafio técnico utilizando Next.js, TypeScript e tRPC.

## Tecnologias utilizadas

- **Next.js 15** — framework React com App Router e renderização no servidor.
- **React 19** — construção da interface.
- **TypeScript** — tipagem estática.
- **tRPC** — comunicação tipada entre frontend e backend.
- **TanStack Query** — gerenciamento de consultas e mutations.
- **Zod** — validação dos dados.

## Funcionalidades

- Listagem de tarefas com paginação e carregamento infinito (infinite scroll).
- Cadastro de novas tarefas.
- Edição de tarefas existentes.
- Exclusão de tarefas.
- Visualização dos detalhes de uma tarefa.
- Validação dos campos do formulário.
- Feedback visual para operações realizadas.
- Tratamento de erros e estados de carregamento.

## Arquitetura

O projeto utiliza o App Router do Next.js.

A listagem inicial das tarefas é obtida no servidor, utilizando um caller do tRPC (`src/trpc/server.ts`). As operações de cadastro, edição e exclusão são realizadas por mutations do tRPC no client.

Os tipos de domínio são inferidos diretamente do router tRPC com `inferRouterOutputs`, garantindo que frontend e backend compartilhem a mesma tipagem sem duplicação manual.

Os dados são armazenados em memória, por meio de um array compartilhado no servidor. Portanto, não há integração com banco de dados e os dados são perdidos quando o processo do servidor é reiniciado.

A validação dos dados é realizada com Zod no backend, garantindo que as operações recebam informações válidas.

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm

### Instalação

Clone o repositório:

```bash
git clone https://github.com/Lara-Vitoria/gerenciador-tarefas.git
```

Acesse a pasta do projeto:

```bash
cd gerenciador-tarefas
```

Instale as dependências:

```bash
npm install
```

### Execução em desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:3000/tarefas`.

### Build de produção

```bash
npm run build
npm run start
```

## Estrutura principal

```text
src/
├── app/
│   ├── api/
│   │   └── trpc/
│   │       └── [trpc]/
│   │           └── route.ts
│   ├── tarefas/
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   ├── nova/
│   │   │   └── page.tsx
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   ├── TaskForm.tsx
│   │   ├── TaskList.tsx
│   │   └── page.tsx
│   ├── globals.css
│   └── layout.tsx
├── server/
│   └── db/
│       └── tasks.ts
└── trpc/
    ├── routers/
    │   ├── _app.ts
    │   └── task.ts
    ├── client.tsx
    ├── init.ts
    ├── server.ts
    └── types.ts
```
