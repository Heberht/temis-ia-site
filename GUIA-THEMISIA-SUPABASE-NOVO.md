# 🚀 Guia Completo: Themisia IA com Supabase

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Passo 1: Configurar Supabase](#passo-1-configurar-supabase)
4. [Passo 2: Criar Banco de Dados](#passo-2-criar-banco-de-dados)
5. [Passo 3: Configurar Projeto Local](#passo-3-configurar-projeto-local)
6. [Passo 4: Rodar Aplicação](#passo-4-rodar-aplicação)
7. [Passo 5: Usar Themisia IA](#passo-5-usar-themisia-ia)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

**Themisia IA** é uma plataforma de análise jurídica inteligente com 5 modos especializados:

| Modo | Descrição |
|------|-----------|
| **Adversarial** | Identifica riscos e vulnerabilidades legais |
| **Estratégico** | Sugere estratégias jurídicas otimizadas |
| **Probatório** | Analisa força de evidências |
| **Redação** | Auxilia na redação de documentos jurídicos |
| **Socrático** | Ensina através de perguntas e respostas |

### ✅ Tecnologias:
- **Frontend**: React 19 + Tailwind CSS 4
- **Backend**: Express + tRPC 11
- **Banco**: PostgreSQL (Supabase)
- **IA**: Google Gemini API
- **Autenticação**: OAuth Manus

---

## 📋 Pré-requisitos

Antes de começar, você precisa:

### 1. Node.js 18+
```bash
# Verificar versão
node --version  # Deve ser v18 ou superior
```
[Download Node.js](https://nodejs.org/)

### 2. pnpm (Gerenciador de Pacotes)
```bash
# Instalar globalmente
npm install -g pnpm

# Verificar versão
pnpm --version  # Deve ser v8 ou superior
```

### 3. Conta Supabase (Grátis)
- Acesse [supabase.com](https://supabase.com)
- Clique "Start your project"
- Faça login com Google ou GitHub

### 4. Chave Gemini API (Grátis)
- Acesse [makersuite.google.com](https://makersuite.google.com)
- Clique "Create API Key"
- Copie a chave

---

## 🔧 PASSO 1: Configurar Supabase

### 1.1 Criar Conta
1. Acesse [supabase.com](https://supabase.com)
2. Clique **"Start your project"**
3. Escolha login com **Google** ou **GitHub**
4. Confirme seu email

### 1.2 Criar Organização
1. Após login, clique **"New organization"**
2. Nome: `Themisia`
3. Clique **"Create organization"**

### 1.3 Criar Projeto
1. Clique **"New project"**
2. Preencha:
   - **Project Name**: `themisia_db`
   - **Database Password**: `Brasil@23##@#` (ou sua senha)
   - **Region**: **South America - São Paulo** (ou mais próxima)
3. Clique **"Create new project"**
4. Aguarde 1-2 minutos

---

## 📊 PASSO 2: Criar Banco de Dados

### 2.1 Acessar SQL Editor
1. Clique em **"SQL Editor"** (menu esquerdo)
2. Clique em **"New query"**

### 2.2 Executar Script SQL
Cole o script completo abaixo no editor:

```sql
-- ============================================================================
-- THEMISIA IA - Script Completo de Banco de Dados para Supabase
-- ============================================================================

-- Criar extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- Tabela: users
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.users (
    id BIGSERIAL PRIMARY KEY,
    "openId" VARCHAR(64) NOT NULL UNIQUE,
    name TEXT,
    email VARCHAR(320),
    "loginMethod" VARCHAR(64),
    role VARCHAR(64) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "lastSignedIn" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_openId ON public.users ("openId");
CREATE INDEX idx_users_email ON public.users (email);
CREATE INDEX idx_users_role ON public.users (role);
CREATE INDEX idx_users_createdAt ON public.users ("createdAt" DESC);

-- ============================================================================
-- Tabela: juridical_conversations
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.juridical_conversations (
    id BIGSERIAL PRIMARY KEY,
    "userId" BIGINT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    mode VARCHAR(64) NOT NULL DEFAULT 'adversarial' 
        CHECK (mode IN ('adversarial', 'estrategico', 'probatorio', 'redacao', 'socratico')),
    description TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_juridical_conversations_userId ON public.juridical_conversations ("userId");
CREATE INDEX idx_juridical_conversations_mode ON public.juridical_conversations (mode);
CREATE INDEX idx_juridical_conversations_userId_createdAt ON public.juridical_conversations ("userId", "createdAt" DESC);
CREATE INDEX idx_juridical_conversations_createdAt ON public.juridical_conversations ("createdAt" DESC);

-- ============================================================================
-- Tabela: conversation_messages
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.conversation_messages (
    id BIGSERIAL PRIMARY KEY,
    "conversationId" BIGINT NOT NULL REFERENCES public.juridical_conversations(id) ON DELETE CASCADE,
    role VARCHAR(64) NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversation_messages_conversationId ON public.conversation_messages ("conversationId");
CREATE INDEX idx_conversation_messages_conversationId_createdAt ON public.conversation_messages ("conversationId", "createdAt" ASC);
CREATE INDEX idx_conversation_messages_role ON public.conversation_messages (role);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.juridical_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_messages ENABLE ROW LEVEL SECURITY;

-- Comentários
COMMENT ON TABLE public.users IS 'Tabela de usuários do sistema Themisia IA';
COMMENT ON TABLE public.juridical_conversations IS 'Tabela de conversas jurídicas com análises de IA';
COMMENT ON TABLE public.conversation_messages IS 'Tabela de mensagens individuais das conversas';

-- ============================================================================
-- Fim do Script
-- ============================================================================
```

### 2.3 Executar
1. Clique **"Run"** (botão azul)
2. Você verá: **"Query executed successfully"**

### 2.4 Verificar Tabelas
1. Clique em **"Table Editor"** (menu esquerdo)
2. Você deve ver 3 tabelas:
   - `users`
   - `juridical_conversations`
   - `conversation_messages`

---

## 💻 PASSO 3: Configurar Projeto Local

### 3.1 Obter Connection String
1. Clique em **"Settings"** (engrenagem, canto inferior esquerdo)
2. Selecione **"Database"**
3. Copie a string em **"Connection string"** → **"URI"**

**Exemplo:**
```
postgresql://postgres:Brasil@23##@#@db.jgspxjpgqjihrmghlinh.supabase.co:5432/postgres
```

### 3.2 Extrair Projeto
```bash
unzip temis-ia-site.zip
cd temis-ia-site
```

### 3.3 Criar `.env.local`
Na raiz do projeto, crie arquivo `.env.local`:

```env
# Database - Supabase PostgreSQL
DATABASE_URL="postgresql://postgres:Brasil@23##@#@db.jgspxjpgqjihrmghlinh.supabase.co:5432/postgres"

# Gemini API - Obtenha em https://makersuite.google.com
GEMINI_API_KEY="AIzaSyAAcv64kOOqZogmQ25dr7zEvGLQjENYmBM"

# JWT Secret - Chave para assinar tokens JWT
JWT_SECRET="themisia_jwt_secret_key_2024_production_secure"

# OAuth Configuration
VITE_OAUTH_PORTAL_URL="http://localhost:3000"
OAUTH_SERVER_URL="http://localhost:3000"
VITE_APP_ID="local-dev"

# Application
VITE_APP_TITLE="Themisia IA"
NODE_ENV="development"
PORT="3000"
```

### 3.4 Instalar Dependências
```bash
pnpm install
```

Isso pode levar 2-5 minutos na primeira vez.

---

## 🚀 PASSO 4: Rodar Aplicação

### 4.1 Iniciar Servidor
```bash
pnpm dev
```

Você verá:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

### 4.2 Acessar Aplicação
Abra seu navegador:
```
http://localhost:3000
```

---

## 📝 PASSO 5: Usar Themisia IA

### 5.1 Página Inicial
- Clique em **"Acessar Plataforma"**
- Você será redirecionado para análise jurídica

### 5.2 Escolher Modo
Selecione um dos 5 modos:
- **Adversarial**: Análise de riscos
- **Estratégico**: Estratégias jurídicas
- **Probatório**: Força de evidências
- **Redação**: Auxílio em documentos
- **Socrático**: Ensino interativo

### 5.3 Fazer Análise
1. Digite sua pergunta jurídica
2. Clique **"Enviar"**
3. Aguarde a resposta da IA
4. Histórico é salvo automaticamente

### 5.4 Exportar Conversa
1. Clique botão **"Exportar PDF"**
2. Conversa é baixada em PDF

---

## 🆘 Troubleshooting

### ❌ Erro: "Connection refused"
**Solução:**
1. Verifique se a connection string está correta
2. Confirme a senha do Supabase
3. Teste em SQL Editor do Supabase

### ❌ Erro: "GEMINI_API_KEY is not defined"
**Solução:**
1. Verifique se `.env.local` existe
2. Confirme que `GEMINI_API_KEY` está preenchida
3. Reinicie: `pnpm dev`

### ❌ Erro: "Port 3000 is already in use"
**Solução:**
```bash
# Use outra porta
PORT=3001 pnpm dev
```

### ❌ Aplicação não conecta ao banco
**Solução:**
1. Teste connection string em SQL Editor do Supabase
2. Verifique `.env.local`
3. Reinicie: `pnpm dev`
4. Verifique logs do servidor

### ❌ Erro: "Cannot find module"
**Solução:**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## 📊 Monitorar Uso Supabase

### Dashboard Supabase:
1. Clique em **"Database"** → **"Usage"**
2. Veja:
   - Armazenamento usado (500MB grátis)
   - Conexões ativas
   - Queries executadas

### Limites Grátis:
- ✅ 500MB de armazenamento
- ✅ Ilimitado de queries
- ✅ Backups automáticos
- ✅ SSL/TLS incluído

---

## 🔒 Segurança

### Boas Práticas:
1. ✅ Nunca compartilhe `.env.local`
2. ✅ Adicione `.env.local` ao `.gitignore`
3. ✅ Use senhas fortes no Supabase
4. ✅ Habilite 2FA na conta Supabase
5. ✅ Revise políticas de RLS regularmente

### Arquivo `.gitignore`:
```
.env.local
.env
.env.*.local
node_modules/
dist/
```

---

## 📚 Recursos Úteis

- **Supabase Docs**: https://supabase.com/docs
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Drizzle ORM**: https://orm.drizzle.team/
- **Themisia IA**: http://localhost:3000

---

## 🎯 Próximos Passos

1. ✅ Seguir este guia passo-a-passo
2. ✅ Rodar `pnpm dev`
3. ✅ Testar funcionalidades
4. ✅ Fazer análises jurídicas
5. 🚀 Deploy quando pronto

---

## 📞 Suporte

Se tiver dúvidas:
1. Consulte este guia
2. Verifique os logs do servidor
3. Teste a connection string no Supabase
4. Verifique variáveis de ambiente

---

**Pronto? Comece agora! 🚀**

Tempo total: **15-20 minutos**

---

## ✅ Checklist Final

- [ ] Conta Supabase criada
- [ ] Projeto `themisia_db` criado
- [ ] Script SQL executado
- [ ] Tabelas criadas (3 tabelas visíveis)
- [ ] Connection string copiada
- [ ] `.env.local` criado e preenchido
- [ ] `pnpm install` executado
- [ ] `pnpm dev` rodando
- [ ] Aplicação acessível em http://localhost:3000
- [ ] Primeira análise jurídica realizada ✨

---

**Parabéns! Você está pronto para usar Themisia IA! 🎉**
