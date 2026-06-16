import { describe, expect, it, vi, beforeAll } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";
import { TRPCError } from "@trpc/server";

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

function createContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("juridical router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("analyze procedure", () => {
    it("deve analisar um caso jurídico com modo padrão", async () => {
      const result = await caller.juridical.analyze({
        question: "Qual é a responsabilidade civil no direito brasileiro?",
      });

      expect(result.success).toBe(true);
      expect(result.analysis).toContain("Análise jurídica");
      expect(result.mode).toBe("adversarial");
    });

    it("deve analisar um caso jurídico com modo específico", async () => {
      const result = await caller.juridical.analyze({
        question: "Como estruturar uma ação de indenização?",
        mode: "estrategico",
      });

      expect(result.success).toBe(true);
      expect(result.analysis).toContain("Análise jurídica");
      expect(result.mode).toBe("estrategico");
    });

    it("deve rejeitar pergunta muito curta", async () => {
      try {
        await caller.juridical.analyze({
          question: "Curto",
        });
        expect.fail("Deveria ter lançado um erro");
      } catch (error) {
        expect(error).toBeInstanceOf(TRPCError);
      }
    });

    it("deve suportar histórico de conversa", async () => {
      const history = [
        { role: "user" as const, content: "Primeira pergunta" },
        { role: "assistant" as const, content: "Primeira resposta" },
      ];

      const result = await caller.juridical.analyze({
        question: "Segunda pergunta com mais de dez caracteres",
        history,
      });

      expect(result.success).toBe(true);
      expect(result.analysis).toContain("Análise jurídica");
    });
  });

  describe("suggestions procedure", () => {
    it("deve gerar sugestões de estratégia jurídica", async () => {
      const result = await caller.juridical.suggestions({
        caseDescription: "Cliente foi prejudicado em contrato de compra e venda de imóvel com vícios ocultos",
      });

      expect(result.success).toBe(true);
      expect(result.suggestions).toHaveLength(5);
      expect(result.suggestions[0]).toContain("Sugestão");
    });

    it("deve rejeitar descrição muito curta", async () => {
      try {
        await caller.juridical.suggestions({
          caseDescription: "Curto",
        });
        expect.fail("Deveria ter lançado um erro");
      } catch (error) {
        expect(error).toBeInstanceOf(TRPCError);
      }
    });
  });

  describe("validateQuestion procedure", () => {
    it("deve validar pergunta válida", async () => {
      const result = await caller.juridical.validateQuestion({
        question: "Qual é a responsabilidade civil no direito brasileiro?",
      });

      expect(result.isValid).toBe(true);
      expect(result.message).toBe("Pergunta válida");
    });

    it("deve rejeitar pergunta muito curta", async () => {
      const result = await caller.juridical.validateQuestion({
        question: "Curto",
      });

      expect(result.isValid).toBe(false);
    });

    it("deve rejeitar pergunta vazia", async () => {
      const result = await caller.juridical.validateQuestion({
        question: "",
      });

      expect(result.isValid).toBe(false);
    });
  });
});
