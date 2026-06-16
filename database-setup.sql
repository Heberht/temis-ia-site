-- ============================================================================
-- THEMISIA IA - Database Setup Script
-- ============================================================================
-- Execute este script em seu banco de dados MySQL/MariaDB local
-- para criar a estrutura completa do projeto Themisia IA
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

-- ============================================================================
-- Dados de Exemplo (Opcional)
-- ============================================================================
-- Descomente as linhas abaixo para inserir dados de teste

-- INSERT INTO `users` (`openId`, `name`, `email`, `loginMethod`, `role`) 
-- VALUES ('test-user-001', 'Usuário Teste', 'teste@example.com', 'oauth', 'user');

-- INSERT INTO `juridical_conversations` (`userId`, `title`, `mode`, `description`) 
-- VALUES (1, 'Análise de Contrato', 'adversarial', 'Análise adversarial de cláusulas contratuais');

-- INSERT INTO `conversation_messages` (`conversationId`, `role`, `content`) 
-- VALUES (1, 'user', 'Quais são os riscos legais neste contrato?');

-- ============================================================================
-- Verificação de Estrutura
-- ============================================================================

-- Exibir estrutura das tabelas criadas:
-- DESCRIBE users;
-- DESCRIBE juridical_conversations;
-- DESCRIBE conversation_messages;

-- Exibir índices:
-- SHOW INDEXES FROM users;
-- SHOW INDEXES FROM juridical_conversations;
-- SHOW INDEXES FROM conversation_messages;
