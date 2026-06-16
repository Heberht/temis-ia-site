# Themisia IA - Guia de Instalação Local

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **pnpm** (gerenciador de pacotes) - instale com: `npm install -g pnpm`
- **MySQL/MariaDB** 5.7+ ([Download](https://www.mysql.com/downloads/))
- **Git** (opcional, para versionamento)

## 🚀 Passos de Instalação

### 1. Extrair o Projeto

```bash
# Extraia o arquivo temis-ia-site.zip
unzip temis-ia-site.zip
cd temis-ia-site
```

### 2. Configurar o Banco de Dados

#### 2.1 Criar Banco de Dados

```bash
# Abra o MySQL/MariaDB
mysql -u root -p

# Dentro do MySQL, execute:
CREATE DATABASE themisia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

#### 2.2 Executar Script de Estrutura

```bash
# Execute o script SQL para criar as tabelas
mysql -u root -p themisia_db < database-setup.sql
```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Banco de Dados
DATABASE_URL="mysql://root:sua_senha@localhost:3306/themisia_db"

# Autenticação JWT
JWT_SECRET="sua_chave_secreta_super_segura_aqui"

# OAuth Manus (opcional para desenvolvimento local)
VITE_APP_ID="seu_app_id"
OAUTH_SERVER_URL="https://oauth.manus.space"
VITE_OAUTH_PORTAL_URL="https://manus.space/login"

# Gemini API (para análises jurídicas)
GEMINI_API_KEY="sua_chave_api_gemini"

# Informações do Proprietário
OWNER_NAME="Seu Nome"
OWNER_OPEN_ID="seu_open_id"

# URLs de API Manus (se usar)
BUILT_IN_FORGE_API_URL="https://api.manus.space"
BUILT_IN_FORGE_API_KEY="sua_chave_api"

# Analytics (opcional)
VITE_ANALYTICS_ENDPOINT="https://analytics.manus.space"
VITE_ANALYTICS_WEBSITE_ID="seu_website_id"

# Frontend
VITE_FRONTEND_FORGE_API_URL="https://api.manus.space"
VITE_FRONTEND_FORGE_API_KEY="sua_chave_frontend"

# Título e Logo da Aplicação
VITE_APP_TITLE="Themisia IA"
VITE_APP_LOGO="https://seu-dominio.com/logo.png"
```

### 4. Instalar Dependências

```bash
# Instale todas as dependências do projeto
pnpm install
```

### 5. Iniciar o Servidor de Desenvolvimento

```bash
# Inicie o servidor em modo desenvolvimento
pnpm dev
```

O servidor estará disponível em: **http://localhost:3000**

## 📁 Estrutura do Projeto

```
temis-ia-site/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilitários
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers/           # Rotas tRPC
│   ├── db.ts              # Helpers de banco de dados
│   └── gemini.ts          # Integração com Gemini API
├── drizzle/               # Migrações e schema do banco
├── shared/                # Código compartilhado
├── package.json           # Dependências do projeto
├── tsconfig.json          # Configuração TypeScript
└── vite.config.ts         # Configuração Vite
```

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de desenvolvimento

# Build
pnpm build            # Compila para produção

# Testes
pnpm test             # Executa testes vitest

# Verificação
pnpm check            # Verifica tipos TypeScript
pnpm format           # Formata código com Prettier

# Banco de Dados
pnpm db:push          # Gera e aplica migrações
```

## 🔐 Variáveis Obrigatórias vs Opcionais

### Obrigatórias (para funcionar localmente)
- `DATABASE_URL` - Conexão com MySQL
- `JWT_SECRET` - Chave para sessões
- `GEMINI_API_KEY` - Para análises jurídicas com IA

### Opcionais (para funcionalidades avançadas)
- `VITE_APP_ID` - Para autenticação OAuth
- `BUILT_IN_FORGE_API_*` - Para APIs Manus
- `VITE_ANALYTICS_*` - Para analytics

## 🐛 Solução de Problemas

### Erro: "Cannot find module"
```bash
# Limpe cache e reinstale dependências
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection failed"
```bash
# Verifique se MySQL está rodando
# No Windows: Services > MySQL80
# No Mac: brew services start mysql
# No Linux: sudo systemctl start mysql
```

### Erro: "Port 3000 already in use"
```bash
# Mude a porta no vite.config.ts ou use:
pnpm dev -- --port 3001
```

### Erro: "GEMINI_API_KEY is not set"
```bash
# Obtenha uma chave em: https://makersuite.google.com/app/apikey
# Adicione ao arquivo .env
```

## 📚 Documentação Adicional

- **tRPC**: https://trpc.io/docs
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Drizzle ORM**: https://orm.drizzle.team
- **Gemini API**: https://ai.google.dev

## ✅ Checklist de Verificação

- [ ] Node.js 18+ instalado
- [ ] pnpm instalado
- [ ] MySQL/MariaDB rodando
- [ ] Banco de dados criado
- [ ] Script SQL executado
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas (`pnpm install`)
- [ ] Servidor iniciado (`pnpm dev`)
- [ ] Acesso em http://localhost:3000

## 🆘 Suporte

Para problemas ou dúvidas:
1. Verifique os logs do servidor (terminal onde `pnpm dev` está rodando)
2. Consulte a documentação das tecnologias usadas
3. Verifique se todas as variáveis de ambiente estão configuradas

---

**Versão**: 1.0.0  
**Última atualização**: Junho 2026
