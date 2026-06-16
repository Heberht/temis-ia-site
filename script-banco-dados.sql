-- ============================================================================
-- THEMISIA IA - Script Completo de Criação de Banco de Dados
-- ============================================================================
-- Este script cria o banco de dados completo para a plataforma Themisia IA
-- Compatível com MySQL 5.7+ e MariaDB
-- ============================================================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS `themisia_db` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Usar o banco de dados
USE `themisia_db`;

-- ============================================================================
-- Tabela: users
-- Descrição: Armazena informações dos usuários
-- ============================================================================
CREATE TABLE IF NOT EXISTS `users` (
    `id` int AUTO_INCREMENT NOT NULL,
    `openId` varchar(64) NOT NULL COMMENT 'ID único do OAuth',
    `name` text COMMENT 'Nome do usuário',
    `email` varchar(320) COMMENT 'Email do usuário',
    `loginMethod` varchar(64) COMMENT 'Método de login (oauth, email, etc)',
    `role` enum('user','admin') NOT NULL DEFAULT 'user' COMMENT 'Papel do usuário',
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Data de atualização',
    `lastSignedIn` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Último login',
    PRIMARY KEY (`id`),
    UNIQUE KEY `users_openId_unique` (`openId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabela de usuários do sistema';

-- ============================================================================
-- Tabela: juridical_conversations
-- Descrição: Armazena conversas de análise jurídica
-- ============================================================================
CREATE TABLE IF NOT EXISTS `juridical_conversations` (
    `id` int AUTO_INCREMENT NOT NULL,
    `userId` int NOT NULL COMMENT 'ID do usuário proprietário',
    `title` varchar(255) NOT NULL COMMENT 'Título da conversa',
    `mode` enum('adversarial','estrategico','probatorio','redacao','socratico') NOT NULL DEFAULT 'adversarial' COMMENT 'Modo de análise',
    `description` text COMMENT 'Descrição da conversa',
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Data de atualização',
    PRIMARY KEY (`id`),
    KEY `juridical_conversations_userId_idx` (`userId`),
    CONSTRAINT `juridical_conversations_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabela de conversas jurídicas';

-- ============================================================================
-- Tabela: conversation_messages
-- Descrição: Armazena mensagens individuais das conversas
-- ============================================================================
CREATE TABLE IF NOT EXISTS `conversation_messages` (
    `id` int AUTO_INCREMENT NOT NULL,
    `conversationId` int NOT NULL COMMENT 'ID da conversa',
    `role` enum('user','assistant') NOT NULL COMMENT 'Papel do remetente',
    `content` text NOT NULL COMMENT 'Conteúdo da mensagem',
    `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Data de criação',
    PRIMARY KEY (`id`),
    KEY `conversation_messages_conversationId_idx` (`conversationId`),
    CONSTRAINT `conversation_messages_conversationId_fk` FOREIGN KEY (`conversationId`) REFERENCES `juridical_conversations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabela de mensagens de conversas';

-- ============================================================================
-- Índices Adicionais para Otimização
-- ============================================================================

-- Índice para listar conversas de um usuário ordenadas por data
CREATE INDEX IF NOT EXISTS `idx_juridical_conversations_userId_createdAt` 
ON `juridical_conversations` (`userId`, `createdAt` DESC)
COMMENT 'Otimiza busca de conversas por usuário e data';

-- Índice para filtrar conversas por modo
CREATE INDEX IF NOT EXISTS `idx_juridical_conversations_mode` 
ON `juridical_conversations` (`mode`)
COMMENT 'Otimiza filtro por modo de análise';

-- Índice para listar mensagens de uma conversa ordenadas por data
CREATE INDEX IF NOT EXISTS `idx_conversation_messages_conversationId_createdAt` 
ON `conversation_messages` (`conversationId`, `createdAt` ASC)
COMMENT 'Otimiza busca de mensagens por conversa e data';

-- ============================================================================
-- Dados de Exemplo (Opcional - Descomente para usar)
-- ============================================================================

-- Inserir usuário de teste
-- INSERT INTO `users` (`openId`, `name`, `email`, `loginMethod`, `role`) 
-- VALUES ('test-user-001', 'Usuário Teste', 'teste@example.com', 'oauth', 'user');

-- Inserir conversa de exemplo
-- INSERT INTO `juridical_conversations` (`userId`, `title`, `mode`, `description`) 
-- VALUES (1, 'Análise de Contrato', 'adversarial', 'Análise adversarial de cláusulas contratuais');

-- Inserir mensagens de exemplo
-- INSERT INTO `conversation_messages` (`conversationId`, `role`, `content`) 
-- VALUES 
-- (1, 'user', 'Quais são os riscos legais neste contrato?'),
-- (1, 'assistant', 'Analisando o contrato sob perspectiva adversarial...');

-- ============================================================================
-- Verificação de Estrutura (Descomente para verificar)
-- ============================================================================

-- Exibir estrutura das tabelas:
-- DESCRIBE users;
-- DESCRIBE juridical_conversations;
-- DESCRIBE conversation_messages;

-- Exibir índices:
-- SHOW INDEXES FROM users;
-- SHOW INDEXES FROM juridical_conversations;
-- SHOW INDEXES FROM conversation_messages;

-- Exibir contagem de registros:
-- SELECT 'users' as table_name, COUNT(*) as count FROM users
-- UNION ALL
-- SELECT 'juridical_conversations', COUNT(*) FROM juridical_conversations
-- UNION ALL
-- SELECT 'conversation_messages', COUNT(*) FROM conversation_messages;

-- ============================================================================
-- FIM DO SCRIPT
-- ============================================================================
-- Banco de dados criado com sucesso!
-- Próximos passos:
-- 1. Configure o arquivo .env.local com DATABASE_URL
-- 2. Execute: pnpm install
-- 3. Execute: pnpm dev
-- ============================================================================
