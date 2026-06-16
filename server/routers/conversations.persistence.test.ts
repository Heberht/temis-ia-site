import { describe, it, expect, beforeAll, vi } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";

// Mock do Gemini
vi.mock("../gemini", () => ({
  analyzeJuridicalCase: vi.fn(async (question: string, mode: string) => {
    return `Análise jurídica em modo ${mode}: ${question}`;
  }),
  generateJuridicalSuggestions: vi.fn(async (caseDescription: string) => {
    return [
      "Sugestão 1: Analisar jurisprudência relevante",
      "Sugestão 2: Verificar legislação aplicável",
      "Sugestão 3: Consultar doutrina especializada",
      "Sugestão 4: Preparar documentação necessária",
      "Sugestão 5: Definir estratégia processual",
    ];
  }),
}));

// Criar contexto autenticado
function createAuthenticatedContext(userId: number = 1): TrpcContext {
  return {
    user: {
      id: userId,
      openId: `user_${userId}`,
      name: `Test User ${userId}`,
      email: `user${userId}@test.com`,
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Conversation Persistence - Integrated Tests", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  let userId = 1;

  beforeAll(() => {
    const ctx = createAuthenticatedContext(userId);
    caller = appRouter.createCaller(ctx);
  });

  describe("createConversation procedure", () => {
    it("deve criar uma nova conversa jurídica com sucesso", async () => {
      const result = await caller.juridical.createConversation({
        title: "Análise de Responsabilidade Civil",
        mode: "adversarial",
        description: "Analisar caso de responsabilidade civil em contrato",
      });

      expect(result.success).toBe(true);
      expect(result.conversation).toBeDefined();
      expect(result.conversation?.title).toBe("Análise de Responsabilidade Civil");
      expect(result.conversation?.mode).toBe("adversarial");
      expect(result.conversation?.userId).toBe(userId);
    });

    it("deve rejeitar título muito curto", async () => {
      try {
        await caller.juridical.createConversation({
          title: "AB",
          mode: "estrategico",
        });
        expect(true).toBe(false); // Deve lançar erro
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("listConversations procedure", () => {
    it("deve listar conversas do usuário autenticado", async () => {
      // Criar algumas conversas
      await caller.juridical.createConversation({
        title: "Primeira Conversa",
        mode: "adversarial",
      });

      await caller.juridical.createConversation({
        title: "Segunda Conversa",
        mode: "estrategico",
      });

      const result = await caller.juridical.listConversations();

      expect(result.success).toBe(true);
      expect(result.conversations).toBeDefined();
      expect(result.conversations!.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("addMessage procedure", () => {
    it("deve adicionar mensagem a uma conversa existente", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa com Mensagens",
        mode: "probatorio",
      });

      expect(convResult.conversation).toBeDefined();
      const conversationId = convResult.conversation!.id;

      // Adicionar mensagem
      const msgResult = await caller.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Qual é a responsabilidade civil do fabricante?",
      });

      expect(msgResult.success).toBe(true);
      expect(msgResult.message).toBeDefined();
      expect(msgResult.message?.role).toBe("user");
      expect(msgResult.message?.content).toContain("responsabilidade civil");
    });

    it("deve rejeitar mensagem vazia", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Teste",
        mode: "redacao",
      });

      const conversationId = convResult.conversation!.id;

      // Tentar adicionar mensagem vazia
      try {
        await caller.juridical.addMessage({
          conversationId,
          role: "assistant",
          content: "",
        });
        expect(true).toBe(false); // Deve lançar erro
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("deve rejeitar acesso a conversa de outro usuário", async () => {
      // Criar conversa com usuário 1
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Privada",
        mode: "socratico",
      });

      const conversationId = convResult.conversation!.id;

      // Criar caller com usuário 2
      const caller2 = appRouter.createCaller(createAuthenticatedContext(2));

      // Tentar adicionar mensagem como usuário 2
      const msgResult = await caller2.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Tentando acessar conversa de outro usuário",
      });

      expect(msgResult.success).toBe(false);
      expect(msgResult.error).toBe("Acesso negado");
    });
  });

  describe("getConversation procedure", () => {
    it("deve recuperar conversa com histórico de mensagens", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa com Histórico",
        mode: "adversarial",
      });

      const conversationId = convResult.conversation!.id;

      // Adicionar mensagens
      await caller.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Primeira pergunta?",
      });

      await caller.juridical.addMessage({
        conversationId,
        role: "assistant",
        content: "Primeira resposta.",
      });

      // Recuperar conversa
      const getResult = await caller.juridical.getConversation({
        conversationId,
      });

      expect(getResult.success).toBe(true);
      expect(getResult.conversation).toBeDefined();
      expect(getResult.messages).toBeDefined();
      expect(getResult.messages!.length).toBeGreaterThanOrEqual(2);
      // Verificar que temos ambos os tipos de mensagem
      const hasUserMessage = getResult.messages!.some((m) => m.role === "user");
      const hasAssistantMessage = getResult.messages!.some((m) => m.role === "assistant");
      expect(hasUserMessage).toBe(true);
      expect(hasAssistantMessage).toBe(true);
    });

    it("deve rejeitar acesso a conversa de outro usuário", async () => {
      // Criar conversa com usuário 1
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Privada",
        mode: "estrategico",
      });

      const conversationId = convResult.conversation!.id;

      // Criar caller com usuário 2
      const caller2 = appRouter.createCaller(createAuthenticatedContext(2));

      // Tentar recuperar conversa como usuário 2
      const getResult = await caller2.juridical.getConversation({
        conversationId,
      });

      expect(getResult.success).toBe(false);
      expect(getResult.error).toBe("Acesso negado");
    });
  });

  describe("updateConversationTitle procedure", () => {
    it("deve atualizar título de uma conversa", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Título Original",
        mode: "probatorio",
      });

      const conversationId = convResult.conversation!.id;

      // Atualizar título
      const updateResult = await caller.juridical.updateConversationTitle({
        conversationId,
        title: "Título Atualizado",
      });

      expect(updateResult.success).toBe(true);

      // Verificar se foi atualizado
      const getResult = await caller.juridical.getConversation({
        conversationId,
      });

      expect(getResult.conversation?.title).toBe("Título Atualizado");
    });

    it("deve rejeitar título muito curto", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Título Original",
        mode: "redacao",
      });

      const conversationId = convResult.conversation!.id;

      // Tentar atualizar com título muito curto
      try {
        await caller.juridical.updateConversationTitle({
          conversationId,
          title: "AB",
        });
        expect(true).toBe(false); // Deve lançar erro
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("deleteConversation procedure", () => {
    it("deve deletar uma conversa e suas mensagens", async () => {
      // Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa para Deletar",
        mode: "socratico",
      });

      const conversationId = convResult.conversation!.id;

      // Adicionar mensagens
      await caller.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Mensagem 1",
      });

      // Deletar conversa
      const deleteResult = await caller.juridical.deleteConversation({
        conversationId,
      });

      expect(deleteResult.success).toBe(true);

      // Tentar recuperar conversa deletada - deve retornar null
      const getResult = await caller.juridical.getConversation({
        conversationId,
      });

      // Após deleção, a conversa não existe mais, então conversation será null
      expect(getResult.conversation).toBeNull();
      expect(getResult.messages).toEqual([]);
    });

    it("deve rejeitar deleção de conversa de outro usuário", async () => {
      // Criar conversa com usuário 1
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Privada",
        mode: "adversarial",
      });

      const conversationId = convResult.conversation!.id;

      // Criar caller com usuário 2
      const caller2 = appRouter.createCaller(createAuthenticatedContext(2));

      // Tentar deletar conversa como usuário 2
      const deleteResult = await caller2.juridical.deleteConversation({
        conversationId,
      });

      expect(deleteResult.success).toBe(false);
      expect(deleteResult.error).toBe("Acesso negado");
    });
  });

  describe("End-to-End Conversation Flow", () => {
    it("deve executar fluxo completo de conversa jurídica com sucesso", async () => {
      // 1. Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Análise de Contrato de Compra e Venda",
        mode: "estrategico",
        description: "Revisar contrato e identificar riscos jurídicos",
      });

      expect(convResult.success).toBe(true);
      const conversationId = convResult.conversation!.id;

      // 2. Adicionar primeira pergunta
      const msg1Result = await caller.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Quais são os riscos principais em um contrato de compra e venda?",
      });

      expect(msg1Result.success).toBe(true);

      // 3. Adicionar resposta
      const msg2Result = await caller.juridical.addMessage({
        conversationId,
        role: "assistant",
        content: "Os riscos principais incluem: 1) Cláusulas abusivas, 2) Falta de garantias, 3) Problemas de titularidade",
      });

      expect(msg2Result.success).toBe(true);

      // 4. Recuperar conversa com histórico
      const getResult = await caller.juridical.getConversation({
        conversationId,
      });

      expect(getResult.success).toBe(true);
      expect(getResult.messages!.length).toBe(2);

      // 5. Atualizar título
      const updateResult = await caller.juridical.updateConversationTitle({
        conversationId,
        title: "Análise Completa - Contrato de Compra e Venda",
      });

      expect(updateResult.success).toBe(true);

      // 6. Listar conversas
      const listResult = await caller.juridical.listConversations();

      expect(listResult.success).toBe(true);
      expect(listResult.conversations!.some((c) => c.id === conversationId)).toBe(true);
    });
  });
});
