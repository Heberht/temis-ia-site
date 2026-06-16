# ⚡ Passo-a-Passo Rápido: Rodar Themisia IA SEM Banco de Dados

## 🎯 Objetivo
Rodar a aplicação Themisia IA localmente **sem criar banco de dados**. Apenas a interface funcionará.

## ⏱️ Tempo Total: 5 Minutos

---

## 📋 PASSO 1: Verificar Node.js

```bash
node --version
```

Deve mostrar **v18** ou superior.

Se não tiver, [baixe aqui](https://nodejs.org/)

---

## 📋 PASSO 2: Instalar pnpm

```bash
npm install -g pnpm
```

Verifique:
```bash
pnpm --version
```

---

## 📋 PASSO 3: Extrair Projeto

```bash
unzip temis-ia-site.zip
cd temis-ia-site
```

---

## 📋 PASSO 4: Criar `.env.local`

Na pasta `temis-ia-site`, crie arquivo `.env.local`:

**Windows (cmd):**
```bash
type nul > .env.local
```

**macOS/Linux:**
```bash
touch .env.local
```

---

## 📋 PASSO 5: Preencher `.env.local`

Abra o arquivo `.env.local` em um editor de texto e cole:

```env
# Database - Deixar em branco (sem banco)
DATABASE_URL=""

# Gemini API - Obtenha em https://makersuite.google.com
GEMINI_API_KEY="AIzaSyAAcv64kOOqZogmQ25dr7zEvGLQjENYmBM"

# JWT Secret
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

**Salve o arquivo.**

---

## 📋 PASSO 6: Instalar Dependências

```bash
pnpm install
```

Aguarde 2-5 minutos.

---

## 📋 PASSO 7: Rodar Aplicação

```bash
pnpm dev
```

Você verá:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

---

## 📋 PASSO 8: Acessar no Navegador

Abra seu navegador e acesse:

```
http://localhost:3000
```

---

## ✅ Pronto!

Você verá:
- ✅ Homepage do Themisia IA
- ✅ Menu de navegação
- ✅ Seção de planos
- ✅ Seção "Quem Somos"
- ✅ Botão "Acessar Plataforma"

---

## ⚠️ Limitações (Sem Banco de Dados)

- ❌ Não consegue fazer login
- ❌ Não consegue salvar conversas
- ❌ Não consegue usar análises jurídicas
- ✅ Consegue ver a interface
- ✅ Consegue navegar entre páginas
- ✅ Consegue ver design e layout

---

## 🚀 Para Adicionar Banco de Dados Depois

Quando quiser adicionar banco de dados:

1. Crie conta no Supabase: https://supabase.com
2. Crie projeto
3. Execute o script SQL
4. Atualize `DATABASE_URL` no `.env.local`
5. Reinicie: `pnpm dev`

---

## 🆘 Erros Comuns

### ❌ "Cannot find module"
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### ❌ "Port 3000 is already in use"
```bash
PORT=3001 pnpm dev
```

### ❌ "command not found: pnpm"
```bash
npm install -g pnpm
```

### ❌ "command not found: node"
[Baixe Node.js](https://nodejs.org/)

---

## 📁 Estrutura do Projeto

```
temis-ia-site/
├── client/              # Frontend React
│   ├── src/
│   │   ├── pages/      # Páginas (Home, Planos, etc)
│   │   └── components/ # Componentes
│   └── public/         # Arquivos estáticos
├── server/             # Backend (não funcionará sem DB)
├── .env.local          # Variáveis de ambiente
└── package.json        # Dependências
```

---

## 🎯 O que Você Pode Fazer

✅ **Navegar:**
- Página inicial
- Planos
- Quem Somos
- Contato

✅ **Ver:**
- Design responsivo
- Menu mobile
- Animações
- Botões flutuando

❌ **Não pode:**
- Fazer login
- Usar análises jurídicas
- Salvar conversas
- Exportar PDF

---

## 💡 Próximos Passos

1. ✅ Rodar `pnpm dev`
2. ✅ Explorar interface
3. ✅ Testar responsividade (redimensione a janela)
4. ✅ Depois, configure Supabase para funcionalidade completa

---

## 📞 Comandos Úteis

```bash
# Rodar aplicação
pnpm dev

# Parar aplicação
Ctrl + C

# Instalar dependências
pnpm install

# Formatar código
pnpm format

# Verificar tipos TypeScript
pnpm check

# Executar testes
pnpm test
```

---

## ✅ Checklist

- [ ] Node.js v18+ instalado
- [ ] pnpm instalado
- [ ] Projeto extraído
- [ ] `.env.local` criado
- [ ] `pnpm install` executado
- [ ] `pnpm dev` rodando
- [ ] Acessível em http://localhost:3000
- [ ] Interface carregando corretamente

---

**Pronto? Execute: `pnpm dev` e acesse http://localhost:3000** 🚀

**Tempo total: 5 minutos ⏱️**
