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

describe("PDF Export - Integrated Tests", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  let userId = 1;

  beforeAll(() => {
    const ctx = createAuthenticatedContext(userId);
    caller = appRouter.createCaller(ctx);
  });

  describe("exportConversationPdf procedure", () => {
    it("deve exportar conversa com sucesso em formato PDF", async () => {
      // 1. Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Análise de Contrato para Exportação",
        mode: "estrategico",
        description: "Teste de exportação de conversa em PDF",
      });

      expect(convResult.success).toBe(true);
      const conversationId = convResult.conversation!.id;

      // 2. Adicionar mensagens
      await caller.juridical.addMessage({
        conversationId,
        role: "user",
        content: "Quais são os riscos principais em um contrato?",
      });

      await caller.juridical.addMessage({
        conversationId,
        role: "assistant",
        content: "Os riscos principais incluem cláusulas abusivas, falta de garantias e problemas de titularidade.",
      });

      // 3. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.content).toBeDefined();
      expect(exportResult.filename).toBeDefined();
      expect(exportResult.content).toContain("ANÁLISE JURÍDICA - TEMIS IA");
      expect(exportResult.content).toContain("Análise de Contrato para Exportação");
      expect(exportResult.content).toContain("ANÁLISE ESTRATÉGICA");
      expect(exportResult.content).toContain("Quais são os riscos principais");
      expect(exportResult.content).toContain("Os riscos principais incluem");
    });

    it("deve incluir metadados corretos no PDF exportado", async () => {
      // 1. Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa com Metadados",
        mode: "adversarial",
        description: "Descrição detalhada da conversa",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.content).toContain("Conversa com Metadados");
      expect(exportResult.content).toContain("Descrição detalhada da conversa");
      expect(exportResult.content).toContain("ATAQUE MEU CASO");
      expect(exportResult.filename).toContain("Conversa_com_Metadados");
      expect(exportResult.filename).toMatch(/\d{4}-\d{2}-\d{2}.*\.md/); // Data no formato YYYY-MM-DD e extensão .md
    });

    it("deve rejeitar acesso a conversa de outro usuário", async () => {
      // 1. Criar conversa com usuário 1
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Privada",
        mode: "probatorio",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Criar caller com usuário 2
      const caller2 = appRouter.createCaller(createAuthenticatedContext(2));

      // 3. Tentar exportar conversa como usuário 2
      const exportResult = await caller2.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(false);
      expect(exportResult.error).toBe("Acesso negado");
    });

    it("deve gerar nome de arquivo válido com caracteres especiais", async () => {
      // 1. Criar conversa com título contendo espaços
      const convResult = await caller.juridical.createConversation({
        title: "Análise de Responsabilidade Civil e Contratual",
        mode: "redacao",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.filename).toBeDefined();
      // Verificar que espaços foram substituídos por underscores
      expect(exportResult.filename).toContain("Análise_de_Responsabilidade_Civil_e_Contratual");
      expect(exportResult.filename).toEndWith(".md");
    });

    it("deve incluir histórico completo de mensagens no PDF", async () => {
      // 1. Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa com Histórico Completo",
        mode: "socratico",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Adicionar múltiplas mensagens
      const messages = [
        { role: "user" as const, content: "Primeira pergunta?" },
        { role: "assistant" as const, content: "Primeira resposta." },
        { role: "user" as const, content: "Segunda pergunta?" },
        { role: "assistant" as const, content: "Segunda resposta." },
        { role: "user" as const, content: "Terceira pergunta?" },
        { role: "assistant" as const, content: "Terceira resposta." },
      ];

      for (const msg of messages) {
        await caller.juridical.addMessage({
          conversationId,
          role: msg.role,
          content: msg.content,
        });
      }

      // 3. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.content).toContain("Primeira pergunta");
      expect(exportResult.content).toContain("Primeira resposta");
      expect(exportResult.content).toContain("Segunda pergunta");
      expect(exportResult.content).toContain("Segunda resposta");
      expect(exportResult.content).toContain("Terceira pergunta");
      expect(exportResult.content).toContain("Terceira resposta");
      // Verificar que há marcadores de usuário e IA
      expect(exportResult.content).toContain("👤 Usuário");
      expect(exportResult.content).toContain("⚖️ Temis IA");
    });

    it("deve incluir rodapé com timestamp de exportação", async () => {
      // 1. Criar conversa
      const convResult = await caller.juridical.createConversation({
        title: "Conversa com Rodapé",
        mode: "adversarial",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.content).toContain("Documento gerado automaticamente por Temis IA");
      expect(exportResult.content).toContain("Exportado em");
    });

    it("deve exportar conversa vazia sem mensagens", async () => {
      // 1. Criar conversa sem adicionar mensagens
      const convResult = await caller.juridical.createConversation({
        title: "Conversa Vazia",
        mode: "estrategico",
      });

      const conversationId = convResult.conversation!.id;

      // 2. Exportar conversa
      const exportResult = await caller.juridical.exportConversationPdf({
        conversationId,
      });

      expect(exportResult.success).toBe(true);
      expect(exportResult.content).toBeDefined();
      expect(exportResult.content).toContain("ANÁLISE ESTRATÉGICA");
      // Deve conter o header e rodapé mesmo sem mensagens
      expect(exportResult.content).toContain("ANÁLISE JURÍDICA - TEMIS IA");
    });
  });
});
