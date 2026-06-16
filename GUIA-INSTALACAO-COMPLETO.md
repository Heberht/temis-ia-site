# 🚀 Guia Completo de Instalação - Themisia IA

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js 18+** - [Download aqui](https://nodejs.org/)
- **pnpm** - Execute: `npm install -g pnpm`
- **MySQL 5.7+** ou **MariaDB** - [Download aqui](https://www.mysql.com/downloads/)
- **Git** (opcional) - [Download aqui](https://git-scm.com/)

### Verificar Instalações

```bash
node --version     # Deve ser v18 ou superior
npm --version      # Deve ser v9 ou superior
pnpm --version     # Deve ser v8 ou superior
mysql --version    # Deve estar instalado
```

---

## 📦 Passo 1: Extrair o Projeto

1. Extraia o arquivo `temis-ia-site.zip` em uma pasta de sua escolha:

```bash
unzip temis-ia-site.zip
cd temis-ia-site
```

---

## 🗄️ Passo 2: Criar o Banco de Dados

### Opção A: Usando MySQL Command Line

1. Abra o terminal/cmd e conecte ao MySQL:

```bash
mysql -u root -p
```

2. Digite sua senha do MySQL quando solicitado

3. Crie o banco de dados:

```sql
CREATE DATABASE themisia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE themisia_db;
```

4. Execute o script SQL (copie e cole o conteúdo abaixo ou use o arquivo `database-setup.sql`):

```sql
-- ============================================================================
-- THEMISIA IA - Database Setup Script
-- ============================================================================

-- Criar tabela de usuários
CREATE TABLE IF NOT EXISTS `users` (
    `id` int AUTO_INCREMENT NOT NULL,
    `openId` varchar(64) NOT NULL,
    `name` text,
    `email` varchar(320),
    `loginMethod` varchar(64),
    `role` enum('user','admin') NOT NULL DEFAULT 'user',
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `lastSignedIn` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `users_openId_unique` (`openId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela de conversas jurídicas
CREATE TABLE IF NOT EXISTS `juridical_conversations` (
    `id` int AUTO_INCREMENT NOT NULL,
    `userId` int NOT NULL,
    `title` varchar(255) NOT NULL,
    `mode` enum('adversarial','estrategico','probatorio','redacao','socratico') NOT NULL DEFAULT 'adversarial',
    `description` text,
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `juridical_conversations_userId_idx` (`userId`),
    CONSTRAINT `juridical_conversations_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela de mensagens de conversa
CREATE TABLE IF NOT EXISTS `conversation_messages` (
    `id` int AUTO_INCREMENT NOT NULL,
    `conversationId` int NOT NULL,
    `role` enum('user','assistant') NOT NULL,
    `content` text NOT NULL,
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `conversation_messages_conversationId_idx` (`conversationId`),
    CONSTRAINT `conversation_messages_conversationId_fk` FOREIGN KEY (`conversationId`) REFERENCES `juridical_conversations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Índices adicionais para otimização de queries
-- ============================================================================

CREATE INDEX IF NOT EXISTS `idx_juridical_conversations_userId_createdAt` 
ON `juridical_conversations` (`userId`, `createdAt` DESC);

CREATE INDEX IF NOT EXISTS `idx_juridical_conversations_mode` 
ON `juridical_conversations` (`mode`);

CREATE INDEX IF NOT EXISTS `idx_conversation_messages_conversationId_createdAt` 
ON `conversation_messages` (`conversationId`, `createdAt` ASC);
```

5. Verifique se as tabelas foram criadas:

```sql
SHOW TABLES;
DESCRIBE users;
DESCRIBE juridical_conversations;
DESCRIBE conversation_messages;
```

6. Digite `exit` para sair do MySQL

### Opção B: Usando MySQL Workbench (GUI)

1. Abra MySQL Workbench
2. Crie uma nova conexão (se não tiver)
3. Crie um novo schema chamado `themisia_db`
4. Abra um novo SQL tab
5. Cole o script SQL acima
6. Execute (Ctrl+Enter)

---

## ⚙️ Passo 3: Configurar Variáveis de Ambiente

1. Na pasta do projeto, crie um arquivo `.env.local`:

```bash
# Windows (cmd)
type nul > .env.local

# macOS/Linux
touch .env.local
```

2. Abra o arquivo `.env.local` em um editor de texto e adicione:

```env
# Database
DATABASE_URL="mysql://root:sua_senha_mysql@localhost:3306/themisia_db"

# Gemini API (obtenha em https://makersuite.google.com)
GEMINI_API_KEY="sua_chave_gemini_aqui"

# JWT Secret (gere uma string aleatória segura)
JWT_SECRET="sua_chave_secreta_super_segura_aqui_minimo_32_caracteres"

# OAuth (deixe como está para desenvolvimento local)
VITE_OAUTH_PORTAL_URL="http://localhost:3000"
OAUTH_SERVER_URL="http://localhost:3000"
VITE_APP_ID="local-dev"
```

### Como Obter a Chave Gemini:

1. Acesse [Google AI Studio](https://makersuite.google.com)
2. Clique em "Create API Key"
3. Copie a chave e cole no `.env.local`

### Gerar JWT_SECRET Seguro:

**Windows (PowerShell):**
```powershell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString() + (New-Guid).ToString()))
```

**macOS/Linux:**
```bash
openssl rand -base64 32
```

---

## 📥 Passo 4: Instalar Dependências

```bash
pnpm install
```

Isso pode levar 2-5 minutos na primeira vez.

---

## 🗄️ Passo 5: Sincronizar Banco de Dados (Opcional)

Se quiser usar o Drizzle Kit para sincronizar o schema:

```bash
pnpm db:push
```

---

## 🚀 Passo 6: Iniciar o Servidor

```bash
pnpm dev
```

Você verá uma saída similar a:

```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

---

## 🌐 Passo 7: Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

---

## 🧪 Executar Testes (Opcional)

Para executar os testes vitest:

```bash
pnpm test
```

---

## 🐛 Solução de Problemas

### Erro: "Port 3000 is already in use"

```bash
# Encontre o processo usando a porta 3000
# Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess

# macOS/Linux:
lsof -i :3000

# Mate o processo ou use outra porta:
PORT=3001 pnpm dev
```

### Erro: "Cannot find module 'pnpm'"

```bash
npm install -g pnpm
pnpm install
```

### Erro: "Connection refused" ao conectar ao MySQL

Verifique se:
1. MySQL está rodando
2. Usuário e senha estão corretos no `.env.local`
3. Banco de dados `themisia_db` foi criado
4. Porta MySQL é 3306 (padrão)

### Erro: "GEMINI_API_KEY is not defined"

Certifique-se de que:
1. Arquivo `.env.local` existe
2. `GEMINI_API_KEY` está definida
3. Reinicie o servidor: `pnpm dev`

---

## 📁 Estrutura do Projeto

```
temis-ia-site/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas (Home, Planos, etc)
│   │   ├── components/    # Componentes reutilizáveis
│   │   └── lib/           # Utilitários
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers/           # Procedimentos tRPC
│   ├── db.ts              # Helpers de banco de dados
│   └── gemini.ts          # Integração com Gemini
├── drizzle/               # Schema e migrações
├── database-setup.sql     # Script SQL
├── .env.local             # Variáveis de ambiente
└── package.json           # Dependências
```

---

## 🎯 Próximos Passos

1. **Explorar a Plataforma**: Acesse http://localhost:3000 e teste os modos de análise
2. **Customizar**: Edite arquivos em `client/src/pages/` para personalizar
3. **Deploy**: Quando pronto, faça deploy no Manus ou outro serviço

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs no terminal
2. Confirme que todas as variáveis de ambiente estão definidas
3. Verifique a conexão com o banco de dados
4. Limpe cache: `rm -rf node_modules && pnpm install`

---

**Bom desenvolvimento! 🚀**
