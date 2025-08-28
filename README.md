# Marketplace API

API REST para o sistema de marketplace, desenvolvida com NestJS, Prisma e PostgreSQL.

## 📋 Funcionalidades Implementadas

### Autenticação e Usuários
- ✅ Cadastro de novos usuários
- ✅ Hash de senha com bcrypt
- ✅ Validação de e-mail e telefone únicos
- ✅ Login com JWT via cookies
- ✅ Atualização de perfil
- ✅ Busca de perfil por ID

### Upload de Arquivos
- ✅ Upload de imagens (jpg, jpeg, png, gif)
- ✅ Upload de PDFs
- ✅ Limite de 5MB por arquivo
- ✅ Armazenamento local com servir estático

### Produtos
- ✅ Criação e edição de produtos
- ✅ Armazenamento de valores em centavos
- ✅ Validação de categoria e usuário
- ✅ Múltiplas imagens por produto
- ✅ Alteração de status (AVAILABLE, SOLD, CANCELLED)
- ✅ Listagem com paginação e filtros
- ✅ Busca por título e descrição
- ✅ Listagem por usuário
- ✅ Registro de visualizações

### Categorias
- ✅ Listagem de todas as categorias
- ✅ Categorias pré-cadastradas via seed

### Métricas
- ✅ Produtos vendidos nos últimos 30 dias
- ✅ Produtos disponíveis
- ✅ Total de visualizações nos últimos 30 dias
- ✅ Visualizações por dia
- ✅ Visualizações por produto (últimos 7 dias)

## 🚀 Tecnologias Utilizadas

- **NestJS** - Framework Node.js
- **Prisma** - ORM
- **SQLite** - Banco de dados (desenvolvimento)
- **JWT** - Autenticação
- **Bcrypt** - Hash de senhas
- **Zod** - Validação de dados
- **Multer** - Upload de arquivos
- **Cookie-parser** - Gerenciamento de cookies

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Configurar banco de dados
npx prisma migrate dev

# Executar seed
npx prisma db seed
```

## 🔧 Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3333
```

## 🏃 Executando o Projeto

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

## 📚 Endpoints da API

### Autenticação
- `POST /users` - Cadastro
- `POST /sessions` - Login
- `DELETE /sessions` - Logout
- `GET /me` - Dados do usuário autenticado

### Usuários
- `GET /users/:id` - Buscar perfil
- `PUT /users` - Atualizar perfil

### Upload
- `POST /attachments` - Upload de arquivo

### Produtos
- `POST /products` - Criar produto
- `PUT /products/:id` - Editar produto
- `GET /products` - Listar produtos
- `GET /products/:id` - Buscar produto
- `PATCH /products/:id/status` - Alterar status
- `POST /products/:id/views` - Registrar visualização
- `GET /users/:userId/products` - Produtos por usuário

### Categorias
- `GET /categories` - Listar categorias

### Métricas
- `GET /metrics` - Métricas do usuário
- `GET /metrics/products/:id/views` - Visualizações do produto

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e
```

## 📝 Regras de Negócio

### Usuários
- E-mail e telefone devem ser únicos
- Senha mínima de 6 caracteres
- Senha é hasheada antes de salvar

### Produtos
- Apenas o dono pode editar/alterar status
- Produtos vendidos não podem ser editados
- Produtos cancelados não podem ser marcados como vendidos
- Produtos vendidos não podem ser cancelados

### Visualizações
- O dono do produto não pode registrar visualização
- Cada usuário só pode registrar uma visualização por produto

## 🔐 Segurança

- Senhas hasheadas com bcrypt
- Autenticação JWT via cookies HTTPOnly
- CORS configurado
- Validação de dados com Zod
- Guards de autenticação nas rotas protegidas