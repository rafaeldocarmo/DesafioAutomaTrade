# 📌 Desafio Automa Trade

Aplicação full stack desenvolvida como code challenge utilizando o T3 Stack. O projeto implementa um SaaS com autenticação, dashboard e gerenciamento de tarefas, demonstrando boas práticas de arquitetura, tipagem forte end-to-end e validação de dados.

## 🚀 Tecnologias Utilizadas

- **Next.js 15** (App Router) - Framework React com roteamento baseado em arquivos e Server Components
- **TypeScript** - Tipagem estática para segurança de tipos em todo o código
- **tRPC** - Framework RPC type-safe para comunicação frontend ↔ backend sem geração de código
- **Drizzle ORM** - ORM leve e type-safe para gerenciamento do banco de dados MySQL
- **Better Auth** - Biblioteca de autenticação moderna com suporte a email/password e OAuth (GitHub)
- **Zod** - Biblioteca de validação de schemas usada para validação de dados no backend (tRPC procedures)
- **Tailwind CSS** - Framework CSS utility-first para estilização responsiva
- **shadcn/ui** - Biblioteca de componentes React acessíveis e customizáveis

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido como desafio técnico para demonstrar competência em:
- Arquitetura full stack com tipagem forte
- Autenticação e autorização
- CRUD completo com validação
- Boas práticas de organização de código
- Uso de tecnologias modernas do ecossistema TypeScript/React

A aplicação permite que usuários autenticados gerenciem suas próprias tarefas, com isolamento completo de dados entre usuários.

## 🔐 Autenticação

A autenticação é implementada usando **Better Auth** com adaptador Drizzle para persistência no banco de dados.

### Funcionalidades Implementadas

- **Sign Up**: Criação de conta com email e senha (`/signup`)
- **Sign In**: Login com email e senha (`/login`)
- **Logout**: Encerramento de sessão via botão na sidebar
- **Proteção de Rotas**: Verificação manual de sessão nas páginas do dashboard
- **OAuth GitHub**: Configurado (requer variáveis de ambiente)

### Validação

- Backend: Validação de dados via Better Auth e Zod nos procedures tRPC
- Frontend: Validação HTML5 nativa nos formulários

### Estrutura

- Rotas de autenticação: `src/app/login/` e `src/app/signup/`
- Handler Better Auth: `src/app/api/auth/[...all]/route.ts`
- Configuração: `src/server/lib/auth.ts`

## 📊 Dashboard

Após autenticação, o usuário é redirecionado para o dashboard (`/dashboard/home`).

### Layout

- **Sidebar**: Navegação lateral com links para Dashboard, Usuários e Tasks
- **Header**: Cabeçalho com informações do sistema
- **Área Principal**: Conteúdo dinâmico baseado na rota selecionada

### Informações do Usuário

O dashboard exibe um card com:
- Nome do usuário autenticado
- Email
- Data de criação da conta
- Contagem de tarefas criadas

### Estrutura de Rotas

- `/dashboard/home` - Página inicial com informações do usuário e listagens
- `/dashboard/task` - Gerenciamento de tarefas (CRUD)
- `/dashboard/users` - Listagem de usuários (apenas visualização)

## 🧩 Funcionalidades

### CRUD de Tasks

Implementação completa de operações CRUD para tarefas:

- **Criar**: Formulário para criação de nova tarefa
- **Listar**: Exibição de todas as tarefas do usuário autenticado
- **Editar**: Edição inline de tarefas existentes
- **Excluir**: Remoção de tarefas com confirmação

### Regras de Negócio

- **Associação ao Usuário**: Cada tarefa é vinculada ao usuário que a criou
- **Autorização**: Apenas o dono da tarefa pode visualizar, editar ou excluir
- **Isolamento de Dados**: Filtros automáticos por `userId` em todas as queries

### Validação

- **Backend**: Schemas Zod para validação de inputs nos procedures tRPC
- **Frontend**: Validação básica via HTML5

## 🧠 Decisões Técnicas e Arquiteturais

### tRPC para Comunicação Type-Safe

tRPC foi escolhido para garantir tipagem forte end-to-end sem necessidade de geração de código ou definição manual de tipos. Os tipos são inferidos automaticamente do backend para o frontend, eliminando discrepâncias entre API e cliente.

**Benefícios:**
- Autocomplete completo no frontend
- Detecção de erros em tempo de desenvolvimento
- Refatoração segura com TypeScript

### Tipagem End-to-End

A tipagem é garantida através de:
- TypeScript em todo o código
- Inferência de tipos do tRPC (`AppRouter` type)
- Schemas Zod que geram tipos TypeScript automaticamente
- Drizzle ORM com tipagem baseada no schema do banco

### Validação com Zod

Zod é utilizado como schema único de validação:
- **Backend**: Todos os procedures tRPC validam inputs com schemas Zod
- **Reutilização**: Os mesmos schemas podem ser compartilhados entre frontend e backend (atualmente usado apenas no backend)

### Drizzle ORM

Drizzle foi escolhido por ser:
- Type-safe: Tipos inferidos do schema
- Leve: Sem overhead de runtime
- Flexível: Queries SQL-like com type safety
- Compatível: Integração nativa com Better Auth

### Organização de Pastas

```
src/
├── app/              # Next.js App Router (rotas e layouts)
│   ├── api/          # API routes (tRPC e Better Auth handlers)
│   ├── dashboard/    # Rotas protegidas do dashboard
│   ├── login/        # Página de login
│   └── signup/        # Página de cadastro
├── components/       # Componentes React reutilizáveis
│   ├── ui/           # Componentes shadcn/ui
│   └── auth/         # Componentes de autenticação
├── server/           # Código executado apenas no servidor
│   ├── api/          # Routers e procedures tRPC
│   ├── db/           # Schema e configuração Drizzle
│   └── lib/          # Utilitários e configurações (auth, client)
├── trpc/             # Configuração do cliente tRPC para React
└── styles/           # Estilos globais (Tailwind)
```

### Separação de Responsabilidades

- **Server Components**: Páginas que precisam de dados do servidor
- **Client Components**: Componentes interativos com estado
- **tRPC Routers**: Lógica de negócio e acesso a dados
- **Components UI**: Componentes puramente de apresentação

## 🗂️ Estrutura do Projeto

### Principais Diretórios

- `src/app/` - Rotas e layouts do Next.js App Router
- `src/server/api/routers/` - Routers tRPC (post, user)
- `src/server/db/` - Schema Drizzle e configuração do banco
- `src/components/` - Componentes React reutilizáveis
- `src/trpc/` - Cliente tRPC para uso no frontend
- `drizzle/` - Migrations do banco de dados

### Arquivos Importantes

- `src/server/lib/auth.ts` - Configuração do Better Auth
- `src/server/api/trpc.ts` - Configuração base do tRPC e procedures protegidos
- `src/server/db/schema.ts` - Schema do banco de dados (tabelas: user, post, session, account, verification)
- `src/env.js` - Validação de variáveis de ambiente com Zod

## ⚙️ Como Rodar o Projeto Localmente

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- MySQL (ou banco compatível)
- Conta GitHub (opcional, para OAuth)

### Passo a Passo

1. **Clonar o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd desafio-automa-trade
   ```

2. **Instalar dependências**
   ```bash
   npm install
   ```

3. **Configurar variáveis de ambiente**
   
   Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:
   ```env
   # Database
   DATABASE_URL="mysql://usuario:senha@localhost:3306/nome_do_banco"
   
   # Better Auth
   BETTER_AUTH_SECRET="seu-secret-key-aqui"
   BETTER_AUTH_URL="http://localhost:3000"
   
   # GitHub OAuth (opcional)
   BETTER_AUTH_GITHUB_CLIENT_ID="seu-client-id"
   BETTER_AUTH_GITHUB_CLIENT_SECRET="seu-client-secret"
   
   # Resend (opcional, para emails)
   RESEND_API_KEY="seu-resend-api-key"
   
   # Node Environment
   NODE_ENV="development"
   ```

   **Nota**: Gere um `BETTER_AUTH_SECRET` seguro (ex: `openssl rand -base64 32`)

4. **Executar migrations do banco de dados**
   ```bash
   npm run db:push
   ```
   
   Ou, se preferir usar migrations:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. **Iniciar o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

6. **Acessar a aplicação**
   
   Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa linter
- `npm run typecheck` - Verifica tipos TypeScript
- `npm run db:generate` - Gera migrations do Drizzle
- `npm run db:push` - Aplica schema diretamente no banco
- `npm run db:studio` - Abre Drizzle Studio (interface visual do banco)

## 📝 Observações Finais

### Limitações Conhecidas

- **Validação Frontend**: Os formulários de autenticação utilizam validação HTML5 nativa. A integração completa com Zod no frontend (via react-hook-form) pode ser implementada para melhorar a experiência do usuário.

- **Proteção de Rotas**: A proteção de rotas é feita manualmente em cada página do dashboard. A implementação de um middleware Next.js centralizado melhoraria a manutenibilidade.

- **Nomenclatura**: O schema do banco utiliza a tabela `post` para representar tarefas. Uma refatoração para renomear para `task` melhoraria a semântica do código.

### Melhorias Futuras

- Implementar validação Zod completa no frontend (react-hook-form + zodResolver)
- Criar middleware Next.js para proteção automática de rotas
- Adicionar testes unitários e de integração
- Implementar paginação nas listagens
- Adicionar filtros e busca nas tarefas
- Melhorar tratamento de erros com mensagens mais específicas
- Implementar loading states mais granulares

### Próximos Passos

1. Refatorar nomenclatura de `post` para `task` no schema e routers
2. Adicionar validação Zod nos formulários do frontend
3. Implementar middleware de proteção de rotas
4. Adicionar testes automatizados
5. Melhorar documentação de API (se necessário)

---

**Desenvolvido como Code Challenge Full Stack utilizando T3 Stack**
