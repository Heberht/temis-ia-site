import { bigserial, pgEnum, pgTable, text, timestamp, varchar, foreignKey } from "drizzle-orm/pg-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */

// Enums para PostgreSQL
export const roleEnum = pgEnum("role", ["user", "admin"]);
export const modeEnum = pgEnum("mode", ["adversarial", "estrategico", "probatorio", "redacao", "socratico"]);
export const messageRoleEnum = pgEnum("message_role", ["user", "assistant"]);

export const users = pgTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: bigserial("id", { mode: "bigint" }).primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: roleEnum("role").default("user").notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn", { withTimezone: true }).defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Conversas jurídicas - armazena histórico de análises
 */
export const juridicalConversations = pgTable(
  "juridical_conversations",
  {
    id: bigserial("id", { mode: "bigint" }).primaryKey(),
    userId: bigserial("userId", { mode: "bigint" }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    mode: modeEnum("mode").default("adversarial").notNull(),
    description: text("description"),
    createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdFk: foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "juridical_conversations_userId_fk",
    }).onDelete("cascade"),
  })
);

export type JuridicalConversation = typeof juridicalConversations.$inferSelect;
export type InsertJuridicalConversation = typeof juridicalConversations.$inferInsert;

/**
 * Mensagens de conversas - armazena cada pergunta e resposta
 */
export const conversationMessages = pgTable(
  "conversation_messages",
  {
    id: bigserial("id", { mode: "bigint" }).primaryKey(),
    conversationId: bigserial("conversationId", { mode: "bigint" }).notNull(),
    role: messageRoleEnum("role").notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    conversationIdFk: foreignKey({
      columns: [table.conversationId],
      foreignColumns: [juridicalConversations.id],
      name: "conversation_messages_conversationId_fk",
    }).onDelete("cascade"),
  })
);

export type ConversationMessage = typeof conversationMessages.$inferSelect;
export type InsertConversationMessage = typeof conversationMessages.$inferInsert;
