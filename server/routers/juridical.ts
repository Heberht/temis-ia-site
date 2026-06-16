import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import {
  analyzeJuridicalCase,
  generateJuridicalSuggestions,
  type JuridicalMessage,
} from "../gemini";
import {
  createConversation,
  getConversationsByUserId,
  getConversationWithMessages,
  addMessageToConversation,
  updateConversationTitle,
  deleteConversation,
} from "../db";

// Schema para validação de mensagens
const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

export const juridicalRouter = router({
  /**
   * Analisa um caso jurídico usando um modo específico
   * Suporta histórico de conversa para manter contexto
   */
  analyze: publicProcedure
    .input(
      z.object({
        question: z.string().min(10, "Pergunta deve ter pelo menos 10 caracteres"),
        mode: z.enum(["adversarial", "estrategico", "probatorio", "redacao", "socratico"]).default("adversarial"),
        history: z.array(messageSchema).optional().default([]),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Converter histórico para o formato esperado pelo Gemini
        const geminiHistory: JuridicalMessage[] = input.history.map((msg) => ({
          role: msg.role === "user" ? "user" : "assistant",
          content: msg.content,
        }));

        const analysis = await analyzeJuridicalCase(
          input.question,
          input.mode,
          geminiHistory
        );

        return {
          success: true,
          analysis,
          mode: input.mode,
        };
      } catch (error) {
        console.error("[Juridical] Erro na análise:", error);
        return {
          success: false,
          analysis:
            "Erro ao processar análise jurídica. Tente novamente ou reformule sua pergunta.",
          mode: input.mode,
        };
      }
    }),

  /**
   * Gera sugestões de estratégia jurídica para um caso
   */
  suggestions: publicProcedure
    .input(
      z.object({
        caseDescription: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres"),
      })
    )
    .query(async ({ input }) => {
      try {
        const suggestions = await generateJuridicalSuggestions(
          input.caseDescription
        );
        return {
          success: true,
          suggestions,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao gerar sugestões:", error);
        return {
          success: false,
          suggestions: [
            "Erro ao gerar sugestões. Tente novamente com uma descrição mais clara.",
          ],
        };
      }
    }),

  /**
   * Valida se uma pergunta é válida para análise jurídica
   */
  validateQuestion: publicProcedure
    .input(z.object({ question: z.string() }))
    .query(({ input }) => {
      const isValid = input.question.trim().length >= 10;
      return {
        isValid,
        message: isValid
          ? "Pergunta válida"
          : "Pergunta deve ter pelo menos 10 caracteres",
      };
    }),

  // ─── CONVERSATION PERSISTENCE ─────────────────────────────────────────────

  /**
   * Cria uma nova conversa jurídica
   */
  createConversation: protectedProcedure
    .input(
      z.object({
        title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
        mode: z
          .enum(["adversarial", "estrategico", "probatorio", "redacao", "socratico"])
          .default("adversarial"),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const conversation = await createConversation(
          ctx.user!.id,
          input.title,
          input.mode,
          input.description
        );

        return {
          success: true,
          conversation,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao criar conversa:", error);
        return {
          success: false,
          conversation: null,
          error: "Erro ao criar conversa",
        };
      }
    }),

  /**
   * Lista todas as conversas do usuário
   */
  listConversations: protectedProcedure.query(async ({ ctx }) => {
    try {
      const conversations = await getConversationsByUserId(ctx.user!.id);
      return {
        success: true,
        conversations,
      };
    } catch (error) {
      console.error("[Juridical] Erro ao listar conversas:", error);
      return {
        success: false,
        conversations: [],
        error: "Erro ao listar conversas",
      };
    }
  }),

  /**
   * Obtém uma conversa com seu histórico de mensagens
   */
  getConversation: protectedProcedure
    .input(z.object({ conversationId: z.number() }))
    .query(async ({ ctx, input }) => {
      try {
        const { conversation, messages } = await getConversationWithMessages(
          input.conversationId
        );

        // Verificar se o usuário é o dono da conversa
        if (conversation && conversation.userId !== ctx.user!.id) {
          return {
            success: false,
            conversation: null,
            messages: [],
            error: "Acesso negado",
          };
        }

        return {
          success: true,
          conversation,
          messages,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao obter conversa:", error);
        return {
          success: false,
          conversation: null,
          messages: [],
          error: "Erro ao obter conversa",
        };
      }
    }),

  /**
   * Adiciona uma mensagem a uma conversa
   */
  addMessage: protectedProcedure
    .input(
      z.object({
        conversationId: z.number(),
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1, "Mensagem não pode estar vazia"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verificar se o usuário é o dono da conversa
        const { conversation } = await getConversationWithMessages(
          input.conversationId
        );

        if (!conversation || conversation.userId !== ctx.user!.id) {
          return {
            success: false,
            message: null,
            error: "Acesso negado",
          };
        }

        const message = await addMessageToConversation(
          input.conversationId,
          input.role,
          input.content
        );

        return {
          success: true,
          message,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao adicionar mensagem:", error);
        return {
          success: false,
          message: null,
          error: "Erro ao adicionar mensagem",
        };
      }
    }),

  /**
   * Atualiza o título de uma conversa
   */
  updateConversationTitle: protectedProcedure
    .input(
      z.object({
        conversationId: z.number(),
        title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verificar se o usuário é o dono da conversa
        const { conversation } = await getConversationWithMessages(
          input.conversationId
        );

        if (!conversation || conversation.userId !== ctx.user!.id) {
          return {
            success: false,
            error: "Acesso negado",
          };
        }

        await updateConversationTitle(input.conversationId, input.title);

        return {
          success: true,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao atualizar conversa:", error);
        return {
          success: false,
          error: "Erro ao atualizar conversa",
        };
      }
    }),

  /**
   * Deleta uma conversa e todas as suas mensagens
   */
  deleteConversation: protectedProcedure
    .input(z.object({ conversationId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // Verificar se o usuário é o dono da conversa
        const { conversation } = await getConversationWithMessages(
          input.conversationId
        );

        if (!conversation || conversation.userId !== ctx.user!.id) {
          return {
            success: false,
            error: "Acesso negado",
          };
        }

        await deleteConversation(input.conversationId);

        return {
          success: true,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao deletar conversa:", error);
        return {
          success: false,
          error: "Erro ao deletar conversa",
        };
      }
    }),

  /**
   * Exporta uma conversa completa em formato PDF
   */
  exportConversationPdf: protectedProcedure
    .input(z.object({ conversationId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // Verificar se o usuário é o dono da conversa
        const { conversation, messages } = await getConversationWithMessages(
          input.conversationId
        );

        if (!conversation || conversation.userId !== ctx.user!.id) {
          return {
            success: false,
            error: "Acesso negado",
          };
        }

        // Gerar conteúdo do PDF em formato markdown
        const pdfContent = generatePdfContent(conversation, messages);

        return {
          success: true,
          content: pdfContent,
          filename: `${conversation.title.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.md`,
        };
      } catch (error) {
        console.error("[Juridical] Erro ao exportar conversa:", error);
        return {
          success: false,
          error: "Erro ao exportar conversa",
        };
      }
    }),
});

/**
 * Gera conteúdo formatado para exportação em PDF
 */
function generatePdfContent(
  conversation: any,
  messages: any[]
): string {
  const modeLabels: Record<string, string> = {
    adversarial: "⚔ ATAQUE MEU CASO",
    estrategico: "◈ ANÁLISE ESTRATÉGICA",
    probatorio: "◉ INTELIGÊNCIA PROBATÓRIA",
    redacao: "✦ REDAÇÃO JURÍDICA",
    socratico: "❓ MÉTODO SOCRÁTICO",
  };

  const lines: string[] = [];

  // Cabeçalho
  lines.push("# ANÁLISE JURÍDICA - TEMIS IA");
  lines.push("");
  lines.push(`## ${conversation.title}`);
  lines.push("");

  // Metadados
  lines.push("### Informações da Análise");
  lines.push("");
  lines.push(`- **Modo**: ${modeLabels[conversation.mode] || conversation.mode}`);
  lines.push(`- **Data**: ${new Date(conversation.createdAt).toLocaleDateString("pt-BR")}`);
  if (conversation.description) {
    lines.push(`- **Descrição**: ${conversation.description}`);
  }
  lines.push("");

  // Histórico de mensagens
  lines.push("---");
  lines.push("");
  lines.push("## Histórico da Conversa");
  lines.push("");

  messages.forEach((msg, index) => {
    const role = msg.role === "user" ? "👤 Usuário" : "⚖️ Temis IA";
    lines.push(`### ${index + 1}. ${role}`);
    lines.push("");
    lines.push(msg.content);
    lines.push("");
  });

  // Rodapé
  lines.push("---");
  lines.push("");
  lines.push("*Documento gerado automaticamente por Temis IA*");
  lines.push(`*Exportado em ${new Date().toLocaleString("pt-BR")}*`);

  return lines.join("\n");
}
