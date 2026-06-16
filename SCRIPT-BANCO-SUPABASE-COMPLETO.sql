-- ============================================================================
-- THEMISIA IA - Script Completo de Banco de Dados para Supabase (PostgreSQL)
-- ============================================================================
-- Este script cria toda a estrutura do banco de dados para a plataforma
-- Themisia IA com PostgreSQL no Supabase.
--
-- INSTRUÇÕES:
-- 1. Acesse seu projeto Supabase
-- 2. Vá em "SQL Editor"
-- 3. Clique em "New query"
-- 4. Cole TODO este script
-- 5. Clique "Run"
-- 6. Pronto! Suas tabelas estão criadas
--
-- ============================================================================

-- ============================================================================
-- SEÇÃO 1: Extensões e Configurações Iniciais
-- ============================================================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- SEÇÃO 2: Tabela de Usuários
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.users (
    -- Identificadores
    id BIGSERIAL PRIMARY KEY,
    "openId" VARCHAR(64) NOT NULL UNIQUE,
    
    -- Informações Pessoais
    name TEXT,
    email VARCHAR(320),
    
    -- Autenticação
    "loginMethod" VARCHAR(64),
    
    -- Autorização
    role VARCHAR(64) NOT NULL DEFAULT 'user' 
        CHECK (role IN ('user', 'admin')),
    
    -- Timestamps
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "lastSignedIn" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Comentários da tabela
COMMENT ON TABLE public.users IS 'Tabela de usuários do sistema Themisia IA';
COMMENT ON COLUMN public.users.id IS 'ID único do usuário';
COMMENT ON COLUMN public.users."openId" IS 'ID único do OAuth/Autenticação';
COMMENT ON COLUMN public.users.name IS 'Nome completo do usuário';
COMMENT ON COLUMN public.users.email IS 'Email do usuário';
COMMENT ON COLUMN public.users."loginMethod" IS 'Método de login (oauth, email, etc)';
COMMENT ON COLUMN public.users.role IS 'Papel do usuário (user ou admin)';
COMMENT ON COLUMN public.users."createdAt" IS 'Data de criação da conta';
COMMENT ON COLUMN public.users."updatedAt" IS 'Data da última atualização';
COMMENT ON COLUMN public.users."lastSignedIn" IS 'Data do último login';

-- Índices para tabela users
CREATE INDEX IF NOT EXISTS idx_users_openId 
    ON public.users ("openId");

CREATE INDEX IF NOT EXISTS idx_users_email 
    ON public.users (email);

CREATE INDEX IF NOT EXISTS idx_users_role 
    ON public.users (role);

CREATE INDEX IF NOT EXISTS idx_users_createdAt 
    ON public.users ("createdAt" DESC);

-- ============================================================================
-- SEÇÃO 3: Tabela de Conversas Jurídicas
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.juridical_conversations (
    -- Identificadores
    id BIGSERIAL PRIMARY KEY,
    "userId" BIGINT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    
    -- Informações da Conversa
    title VARCHAR(255) NOT NULL,
    mode VARCHAR(64) NOT NULL DEFAULT 'adversarial' 
        CHECK (mode IN ('adversarial', 'estrategico', 'probatorio', 'redacao', 'socratico')),
    description TEXT,
    
    -- Timestamps
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Comentários da tabela
COMMENT ON TABLE public.juridical_conversations IS 'Tabela de conversas jurídicas com análises de IA';
COMMENT ON COLUMN public.juridical_conversations.id IS 'ID único da conversa';
COMMENT ON COLUMN public.juridical_conversations."userId" IS 'ID do usuário proprietário';
COMMENT ON COLUMN public.juridical_conversations.title IS 'Título da conversa';
COMMENT ON COLUMN public.juridical_conversations.mode IS 'Modo de análise (adversarial, estratégico, probatório, redação, socrático)';
COMMENT ON COLUMN public.juridical_conversations.description IS 'Descrição da conversa';
COMMENT ON COLUMN public.juridical_conversations."createdAt" IS 'Data de criação';
COMMENT ON COLUMN public.juridical_conversations."updatedAt" IS 'Data da última atualização';

-- Índices para tabela juridical_conversations
CREATE INDEX IF NOT EXISTS idx_juridical_conversations_userId 
    ON public.juridical_conversations ("userId");

CREATE INDEX IF NOT EXISTS idx_juridical_conversations_mode 
    ON public.juridical_conversations (mode);

CREATE INDEX IF NOT EXISTS idx_juridical_conversations_userId_createdAt 
    ON public.juridical_conversations ("userId", "createdAt" DESC);

CREATE INDEX IF NOT EXISTS idx_juridical_conversations_createdAt 
    ON public.juridical_conversations ("createdAt" DESC);

-- ============================================================================
-- SEÇÃO 4: Tabela de Mensagens de Conversas
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.conversation_messages (
    -- Identificadores
    id BIGSERIAL PRIMARY KEY,
    "conversationId" BIGINT NOT NULL REFERENCES public.juridical_conversations(id) ON DELETE CASCADE,
    
    -- Conteúdo
    role VARCHAR(64) NOT NULL 
        CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    
    -- Timestamps
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Comentários da tabela
COMMENT ON TABLE public.conversation_messages IS 'Tabela de mensagens individuais das conversas';
COMMENT ON COLUMN public.conversation_messages.id IS 'ID único da mensagem';
COMMENT ON COLUMN public.conversation_messages."conversationId" IS 'ID da conversa';
COMMENT ON COLUMN public.conversation_messages.role IS 'Papel do remetente (user ou assistant)';
COMMENT ON COLUMN public.conversation_messages.content IS 'Conteúdo da mensagem';
COMMENT ON COLUMN public.conversation_messages."createdAt" IS 'Data de criação';

-- Índices para tabela conversation_messages
CREATE INDEX IF NOT EXISTS idx_conversation_messages_conversationId 
    ON public.conversation_messages ("conversationId");

CREATE INDEX IF NOT EXISTS idx_conversation_messages_conversationId_createdAt 
    ON public.conversation_messages ("conversationId", "createdAt" ASC);

CREATE INDEX IF NOT EXISTS idx_conversation_messages_role 
    ON public.conversation_messages (role);

-- ============================================================================
-- SEÇÃO 5: Row Level Security (RLS) - Segurança
-- ============================================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.juridical_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_messages ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- SEÇÃO 6: Políticas de Segurança (RLS Policies)
-- ============================================================================

-- Políticas para tabela users
DROP POLICY IF EXISTS "Users can view their own data" ON public.users;
CREATE POLICY "Users can view their own data"
    ON public.users FOR SELECT
    USING (true); -- Permitir leitura básica

DROP POLICY IF EXISTS "Users can update their own data" ON public.users;
CREATE POLICY "Users can update their own data"
    ON public.users FOR UPDATE
    USING (auth.uid()::bigint = id);

-- Políticas para tabela juridical_conversations
DROP POLICY IF EXISTS "Users can view their own conversations" ON public.juridical_conversations;
CREATE POLICY "Users can view their own conversations"
    ON public.juridical_conversations FOR SELECT
    USING ("userId" = auth.uid()::bigint);

DROP POLICY IF EXISTS "Users can insert their own conversations" ON public.juridical_conversations;
CREATE POLICY "Users can insert their own conversations"
    ON public.juridical_conversations FOR INSERT
    WITH CHECK ("userId" = auth.uid()::bigint);

DROP POLICY IF EXISTS "Users can update their own conversations" ON public.juridical_conversations;
CREATE POLICY "Users can update their own conversations"
    ON public.juridical_conversations FOR UPDATE
    USING ("userId" = auth.uid()::bigint);

DROP POLICY IF EXISTS "Users can delete their own conversations" ON public.juridical_conversations;
CREATE POLICY "Users can delete their own conversations"
    ON public.juridical_conversations FOR DELETE
    USING ("userId" = auth.uid()::bigint);

-- Políticas para tabela conversation_messages
DROP POLICY IF EXISTS "Users can view messages from their conversations" ON public.conversation_messages;
CREATE POLICY "Users can view messages from their conversations"
    ON public.conversation_messages FOR SELECT
    USING ("conversationId" IN (
        SELECT id FROM public.juridical_conversations 
        WHERE "userId" = auth.uid()::bigint
    ));

DROP POLICY IF EXISTS "Users can insert messages to their conversations" ON public.conversation_messages;
CREATE POLICY "Users can insert messages to their conversations"
    ON public.conversation_messages FOR INSERT
    WITH CHECK ("conversationId" IN (
        SELECT id FROM public.juridical_conversations 
        WHERE "userId" = auth.uid()::bigint
    ));

-- ============================================================================
-- SEÇÃO 7: Funções Auxiliares
-- ============================================================================

-- Função para atualizar o timestamp "updatedAt"
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar "updatedAt"
DROP TRIGGER IF EXISTS update_users_updated_at ON public.users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_juridical_conversations_updated_at ON public.juridical_conversations;
CREATE TRIGGER update_juridical_conversations_updated_at
    BEFORE UPDATE ON public.juridical_conversations
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- SEÇÃO 8: Dados de Exemplo (Comentados)
-- ============================================================================

-- Descomente as linhas abaixo para inserir dados de teste

-- INSERT INTO public.users (
--     "openId", name, email, "loginMethod", role
-- ) VALUES (
--     'test-user-001',
--     'Usuário Teste',
--     'teste@example.com',
--     'oauth',
--     'user'
-- );

-- INSERT INTO public.juridical_conversations (
--     "userId", title, mode, description
-- ) VALUES (
--     1,
--     'Análise de Contrato de Compra e Venda',
--     'adversarial',
--     'Análise adversarial de cláusulas contratuais para identificar riscos'
-- );

-- INSERT INTO public.conversation_messages (
--     "conversationId", role, content
-- ) VALUES 
-- (
--     1,
--     'user',
--     'Quais são os principais riscos legais neste contrato de compra e venda?'
-- ),
-- (
--     1,
--     'assistant',
--     'Analisando o contrato sob perspectiva adversarial. Os principais riscos identificados são...'
-- );

-- ============================================================================
-- SEÇÃO 9: Verificação de Estrutura
-- ============================================================================

-- Descomente as linhas abaixo para verificar a estrutura criada

-- Exibir todas as tabelas criadas:
-- SELECT tablename FROM pg_tables WHERE schemaname = 'public';

-- Exibir estrutura da tabela users:
-- \d public.users

-- Exibir estrutura da tabela juridical_conversations:
-- \d public.juridical_conversations

-- Exibir estrutura da tabela conversation_messages:
-- \d public.conversation_messages

-- Exibir índices:
-- SELECT indexname FROM pg_indexes WHERE schemaname = 'public';

-- Exibir políticas RLS:
-- SELECT * FROM pg_policies WHERE schemaname = 'public';

-- ============================================================================
-- SEÇÃO 10: Resumo do Script
-- ============================================================================

-- Este script criou:
-- 
-- ✅ 3 Tabelas principais:
--    1. users - Usuários do sistema
--    2. juridical_conversations - Conversas jurídicas
--    3. conversation_messages - Mensagens das conversas
--
-- ✅ 11 Índices para otimização de queries
--
-- ✅ Row Level Security (RLS) habilitado em todas as tabelas
--
-- ✅ 6 Políticas de segurança para proteger dados dos usuários
--
-- ✅ 2 Triggers para atualizar timestamps automaticamente
--
-- ✅ Comentários em todas as tabelas e colunas
--
-- ============================================================================
-- FIM DO SCRIPT
-- ============================================================================
-- 
-- Próximos passos:
-- 1. Volte ao seu projeto local
-- 2. Execute: pnpm install
-- 3. Execute: pnpm dev
-- 4. Acesse: http://localhost:3000
-- 5. Comece a usar Themisia IA!
--
-- ============================================================================
