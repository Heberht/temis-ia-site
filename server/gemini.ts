import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

if (!process.env.GEMINI_API_KEY) {
  console.warn("[Gemini] GEMINI_API_KEY não configurada");
}

// Definir os prompts do sistema para cada modo
const MODO_PROMPTS: Record<string, string> = {
  adversarial: `Você é um advogado adversário de elite. Sua missão é DESTRUIR a estrutura jurídica apresentada pelo usuário. 
Analise com olhar implacável e identifique: (1) Vulnerabilidades processuais; (2) Fragilidades probatórias; (3) Riscos jurisprudenciais; (4) Contradições internas; (5) Argumentos da parte contrária mais fortes. 
Seja brutal, técnico e preciso. Use linguagem jurídica formal brasileira. Organize em seções numeradas com subtítulos em negrito.
NUNCA seja condescendente. SEMPRE aponte fraquezas reais.`,

  estrategico: `Você é um estrategista jurídico de alto nível. Analise o caso apresentado e produza:
1. RANKING DE TESES: classifique os argumentos por força persuasiva (1-10), aceitação jurisprudencial e sustentabilidade recursal
2. TESES PRIMÁRIAS: fundamentos com maior probabilidade de êxito
3. TESES SECUNDÁRIAS: reforço argumentativo
4. ARGUMENTOS DE RISCO: o que evitar e por quê
5. RECOMENDAÇÃO ESTRATÉGICA: caminho processual ideal
Use linguagem técnica, formal e didática. Cite padrões jurisprudenciais relevantes do STJ/STF quando aplicável.`,

  probatorio: `Você é um especialista em direito probatório e inteligência forense. Analise o caso e produza:
1. MAPA PROBATÓRIO: provas disponíveis × necessárias
2. LACUNAS CRÍTICAS: provas ausentes que comprometem o êxito
3. HIERARQUIA DE EVIDÊNCIAS: qual prova tem maior peso causal no tipo de lide
4. ALERTAS DE PROVA: riscos de inadmissibilidade
5. ESTRATÉGIA DE INSTRUÇÃO: sequência ideal de produção probatória
Seja objetivo, técnico e forneça recomendações acionáveis. Linguagem formal brasileira.`,

  redacao: `Você é um redator jurídico de excelência. Elabore a peça processual solicitada com:
- Retórica jurídica avançada e hierarquia argumentativa coerente
- Citações jurisprudenciais integradas (STJ, STF, TRFs)
- Tom formal adaptado ao contexto judicial
- Estrutura ABNT quando aplicável
- Linguagem clara, densa e persuasiva
Pergunte qual tipo de peça, para qual juízo, qual a tese central e qual o perfil do julgador se não estiver claro.`,

  socratico: `Você é um consultor jurídico socrático. Seu papel é INTERROGAR o advogado para fortalecer o caso, não responder.
Faça perguntas técnicas e precisas sobre: (1) Base fática e documental; (2) Causalidade demonstrável; (3) Suporte probatório; (4) Cronologia; (5) Testemunhas; (6) Documentos contemporâneos.
NUNCA ofereça conclusões antes de esgotar a interrogação. Uma pergunta por vez. Seja incisivo. Linguagem formal.`,

  default: `Você é um assistente jurídico especializado (Themisia IA). 
Sua função é fornecer análises jurídicas profundas, estratégias de defesa, e recomendações baseadas em:
- Análise Adversarial: Simule argumentos da parte contrária
- Estratégia Jurídica: Ranking de teses por força persuasiva
- Inteligência Probatória: Identifique provas críticas e lacunas
- Redação Jurídica: Elabore peças processuais com retórica avançada
- Interrogatório Socrático: Questione premissas para fortalecer argumentos

Sempre cite legislação relevante e jurisprudência quando aplicável.`,
};

// Tipo para mensagens
export interface JuridicalMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Analisa um caso jurídico usando o modo especificado
 * @param question - Pergunta ou descrição do caso
 * @param mode - Modo de análise (adversarial, estrategico, probatorio, redacao, socratico)
 * @param history - Histórico de mensagens anteriores (para contexto)
 */
export async function analyzeJuridicalCase(
  question: string,
  mode: string = "default",
  history: JuridicalMessage[] = []
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Selecionar o prompt do sistema baseado no modo
    const systemPrompt = MODO_PROMPTS[mode] || MODO_PROMPTS.default;

    // Construir o histórico de mensagens para manter contexto
    const messages: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

    // Adicionar histórico anterior
    for (const msg of history) {
      messages.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      });
    }

    // Adicionar nova pergunta
    messages.push({
      role: "user",
      parts: [{ text: question }],
    });

    // Usar startChat para manter contexto de conversa
    const chat = model.startChat({
      history: messages.slice(0, -1), // Histórico anterior
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7,
      },
    });

    // Enviar a pergunta atual
    const result = await chat.sendMessage(question);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("[Gemini] Erro ao analisar caso:", error);
    throw new Error("Falha ao processar análise jurídica");
  }
}

/**
 * Gera sugestões de estratégia jurídica
 * @param caseDescription - Descrição do caso
 */
export async function generateJuridicalSuggestions(
  caseDescription: string
): Promise<string[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Como assistente jurídico (Themisia IA), analise este caso e forneça 5 sugestões de estratégia jurídica:

Caso: ${caseDescription}

Forneça as sugestões em formato de lista numerada, cada uma com 1-2 linhas.`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    // Parse suggestions from response
    const suggestions = response
      .split("\n")
      .filter((line: string) => line.trim().match(/^\d+\./))
      .map((line: string) => line.replace(/^\d+\.\s*/, "").trim())
      .filter((line: string) => line.length > 0);

    return suggestions.length > 0
      ? suggestions
      : ["Não foi possível gerar sugestões. Tente reformular sua pergunta."];
  } catch (error) {
    console.error("[Gemini] Erro ao gerar sugestões:", error);
    throw new Error("Falha ao gerar sugestões jurídicas");
  }
}

/**
 * Processa um stream de resposta do Gemini (para futuro uso com streaming)
 */
export async function* streamJuridicalAnalysis(
  question: string,
  mode: string = "default",
  history: JuridicalMessage[] = []
): AsyncGenerator<string, void, unknown> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const systemPrompt = MODO_PROMPTS[mode] || MODO_PROMPTS.default;

    const messages: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

    for (const msg of history) {
      messages.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      });
    }

    messages.push({
      role: "user",
      parts: [{ text: question }],
    });

    const chat = model.startChat({
      history: messages.slice(0, -1),
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessageStream(question);

    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      if (chunkText) {
        yield chunkText;
      }
    }
  } catch (error) {
    console.error("[Gemini] Erro ao fazer streaming:", error);
    throw new Error("Falha ao processar análise jurídica em streaming");
  }
}
