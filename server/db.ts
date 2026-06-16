import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, juridicalConversations, conversationMessages, JuridicalConversation, ConversationMessage } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// ─── JURIDICAL CONVERSATIONS ─────────────────────────────────────────────────

export async function createConversation(
  userId: number,
  title: string,
  mode: "adversarial" | "estrategico" | "probatorio" | "redacao" | "socratico" = "adversarial",
  description?: string
): Promise<JuridicalConversation | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create conversation: database not available");
    return null;
  }

  try {
    await db.insert(juridicalConversations).values({
      userId,
      title,
      mode,
      description,
    });

    // Retornar a conversa criada
    const conversations = await db
      .select()
      .from(juridicalConversations)
      .where(eq(juridicalConversations.userId, userId))
      .orderBy(desc(juridicalConversations.createdAt))
      .limit(1);

    return conversations.length > 0 ? conversations[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create conversation:", error);
    throw error;
  }
}

export async function getConversationsByUserId(userId: number): Promise<JuridicalConversation[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversations: database not available");
    return [];
  }

  try {
    return await db
      .select()
      .from(juridicalConversations)
      .where(eq(juridicalConversations.userId, userId))
      .orderBy(desc(juridicalConversations.updatedAt));
  } catch (error) {
    console.error("[Database] Failed to get conversations:", error);
    throw error;
  }
}

export async function getConversationWithMessages(conversationId: number): Promise<{
  conversation: JuridicalConversation | null;
  messages: ConversationMessage[];
}> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversation: database not available");
    return { conversation: null, messages: [] };
  }

  try {
    const convResult = await db
      .select()
      .from(juridicalConversations)
      .where(eq(juridicalConversations.id, conversationId))
      .limit(1);

    const messagesResult = await db
      .select()
      .from(conversationMessages)
      .where(eq(conversationMessages.conversationId, conversationId))
      .orderBy(conversationMessages.createdAt);

    return {
      conversation: convResult.length > 0 ? convResult[0] : null,
      messages: messagesResult,
    };
  } catch (error) {
    console.error("[Database] Failed to get conversation with messages:", error);
    throw error;
  }
}

export async function addMessageToConversation(
  conversationId: number,
  role: "user" | "assistant",
  content: string
): Promise<ConversationMessage | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add message: database not available");
    return null;
  }

  try {
    await db.insert(conversationMessages).values({
      conversationId,
      role,
      content,
    });

    // Retornar a mensagem criada
    const messages = await db
      .select()
      .from(conversationMessages)
      .where(eq(conversationMessages.conversationId, conversationId))
      .orderBy(desc(conversationMessages.createdAt))
      .limit(1);

    return messages.length > 0 ? messages[0] : null;
  } catch (error) {
    console.error("[Database] Failed to add message:", error);
    throw error;
  }
}

export async function updateConversationTitle(
  conversationId: number,
  title: string
): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update conversation: database not available");
    return;
  }

  try {
    await db
      .update(juridicalConversations)
      .set({ title, updatedAt: new Date() })
      .where(eq(juridicalConversations.id, conversationId));
  } catch (error) {
    console.error("[Database] Failed to update conversation:", error);
    throw error;
  }
}

export async function deleteConversation(conversationId: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete conversation: database not available");
    return;
  }

  try {
    // Deletar mensagens primeiro (por causa da FK)
    await db
      .delete(conversationMessages)
      .where(eq(conversationMessages.conversationId, conversationId));

    // Depois deletar a conversa
    await db
      .delete(juridicalConversations)
      .where(eq(juridicalConversations.id, conversationId));
  } catch (error) {
    console.error("[Database] Failed to delete conversation:", error);
    throw error;
  }
}
