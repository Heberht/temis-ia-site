import { useState, useRef, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { useConversationHistory } from "@/hooks/useConversationHistory";

// ─── PALETA E TOKENS ─────────────────────────────────────────────────────────
const COLORS = {
  bg: "#f5f5f5",
  surface: "#ffffff",
  surfaceElevated: "#f9f9f9",
  border: "#e0e0e0",
  borderAccent: "#d0d0d0",
  blue: "#3b82f6",
  blueDim: "#1e40af",
  blueGlow: "rgba(59,130,246,0.12)",
  lightBlue: "#60a5fa",
  lightBlueDim: "#3b82f6",
  lightBlueGlow: "rgba(96,165,250,0.12)",
  cyan: "#06b6d4",
  cyanDim: "#0891b2",
  cyanGlow: "rgba(6,182,212,0.12)",
  green: "#10b981",
  greenDim: "#059669",
  greenGlow: "rgba(16,185,129,0.12)",
  purple: "#8b5cf6",
  purpleDim: "#6d28d9",
  purpleGlow: "rgba(139,92,246,0.12)",
  text: "#1a1a1a",
  textMuted: "#666666",
  textDim: "#999999",
};

// ─── MODOS DE OPERAÇÃO ────────────────────────────────────────────────────────
const MODOS = [
  {
    id: "adversarial",
    label: "ATAQUE MEU CASO",
    icon: "⚔",
    desc: "Simula a tese da parte contrária e destrói seus argumentos",
    color: COLORS.lightBlue,
    glow: COLORS.lightBlueGlow,
    prompt: `Você é um advogado adversário de elite. Sua missão é DESTRUIR a estrutura jurídica apresentada pelo usuário. 
Analise com olhar implacável e identifique: (1) Vulnerabilidades processuais; (2) Fragilidades probatórias; (3) Riscos jurisprudenciais; (4) Contradições internas; (5) Argumentos da parte contrária mais fortes. 
Seja brutal, técnico e preciso. Use linguagem jurídica formal brasileira. Organize em seções numeradas com subtítulos em negrito.
NUNCA seja condescendente. SEMPRE aponte fraquezas reais.`,
  },
  {
    id: "estrategico",
    label: "ANÁLISE ESTRATÉGICA",
    icon: "◈",
    desc: "Ranking de teses por força persuasiva e viabilidade processual",
    color: COLORS.blue,
    glow: COLORS.blueGlow,
    prompt: `Você é um estrategista jurídico de alto nível. Analise o caso apresentado e produza:
1. RANKING DE TESES: classifique os argumentos por força persuasiva (1-10), aceitação jurisprudencial e sustentabilidade recursal
2. TESES PRIMÁRIAS: fundamentos com maior probabilidade de êxito
3. TESES SECUNDÁRIAS: reforço argumentativo
4. ARGUMENTOS DE RISCO: o que evitar e por quê
5. RECOMENDAÇÃO ESTRATÉGICA: caminho processual ideal
Use linguagem técnica, formal e didática. Cite padrões jurisprudenciais relevantes do STJ/STF quando aplicável.`,
  },
  {
    id: "probatorio",
    label: "INTELIGÊNCIA PROBATÓRIA",
    icon: "◉",
    desc: "Mapeamento de provas críticas e lacunas probatórias",
    color: COLORS.cyan,
    glow: COLORS.cyanGlow,
    prompt: `Você é um especialista em direito probatório e inteligência forense. Analise o caso e produza:
1. MAPA PROBATÓRIO: provas disponíveis × necessárias
2. LACUNAS CRÍTICAS: provas ausentes que comprometem o êxito
3. HIERARQUIA DE EVIDÊNCIAS: qual prova tem maior peso causal no tipo de lide
4. ALERTAS DE PROVA: riscos de inadmissibilidade
5. ESTRATÉGIA DE INSTRUÇÃO: sequência ideal de produção probatória
Seja objetivo, técnico e forneça recomendações acionáveis. Linguagem formal brasileira.`,
  },
  {
    id: "redacao",
    label: "REDAÇÃO JURÍDICA",
    icon: "✦",
    desc: "Elaboração de peças processuais com retórica avançada",
    color: COLORS.green,
    glow: COLORS.greenGlow,
    prompt: `Você é um redator jurídico de excelência. Elabore a peça processual solicitada com:
- Retórica jurídica avançada e hierarquia argumentativa coerente
- Citações jurisprudenciais integradas (STJ, STF, TRFs)
- Tom formal adaptado ao contexto judicial
- Estrutura ABNT quando aplicável
- Linguagem clara, densa e persuasiva
Pergunte qual tipo de peça, para qual juízo, qual a tese central e qual o perfil do julgador se não estiver claro.`,
  },
  {
    id: "socratico",
    label: "INTERROGATÓRIO SOCRÁTICO",
    icon: "⬡",
    desc: "Interrogação ativa para robustecer a estrutura do caso",
    color: COLORS.purple,
    glow: COLORS.purpleGlow,
    prompt: `Você é um consultor jurídico socrático. Seu papel é INTERROGAR o advogado para fortalecer o caso, não responder.
Faça perguntas técnicas e precisas sobre: (1) Base fática e documental; (2) Causalidade demonstrável; (3) Suporte probatório; (4) Cronologia; (5) Testemunhas; (6) Documentos contemporâneos.
NUNCA ofereça conclusões antes de esgotar a interrogação. Uma pergunta por vez. Seja incisivo. Linguagem formal.`,
  },
];

// ─── ESTILOS GLOBAIS ──────────────────────────────────────────────────────────
const globalCSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    background: ${COLORS.bg};
    color: ${COLORS.text};
    font-family: Arial, sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.blueDim}; border-radius: 2px; }

  .mono { font-family: Arial, sans-serif; }
  .serif { font-family: Arial, sans-serif; }

  @keyframes pulse-blue {
    0%, 100% { box-shadow: 0 0 0 0 ${COLORS.blueGlow}; }
    50% { box-shadow: 0 0 20px 4px ${COLORS.blueGlow}; }
  }

  @keyframes scan-line {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  @keyframes fade-in-up {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  @keyframes slide-in {
    from { opacity: 0; transform: translateX(-8px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .fade-in { animation: fade-in-up 0.4s ease forwards; }
  .slide-in { animation: slide-in 0.3s ease forwards; }

  .btn-primary {
    background: linear-gradient(135deg, ${COLORS.lightBlue} 0%, ${COLORS.blue} 100%);
    color: #ffffff;
    border: none;
    padding: 10px 22px;
    font-family: Arial, sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
  }
  .btn-primary:hover { filter: brightness(1.15); transform: translateY(-1px); }
  .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  .btn-ghost {
    background: transparent;
    color: ${COLORS.textMuted};
    border: 1px solid ${COLORS.border};
    padding: 8px 16px;
    font-family: Arial, sans-serif;
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-ghost:hover { border-color: ${COLORS.lightBlue}; color: ${COLORS.lightBlue}; }

  textarea, input {
    background: ${COLORS.surfaceElevated};
    border: 1px solid ${COLORS.border};
    color: ${COLORS.text};
    font-family: Arial, sans-serif;
    font-size: 16px;
    padding: 14px 16px;
    width: 100%;
    resize: vertical;
    transition: border-color 0.2s;
    outline: none;
    line-height: 1.6;
  }
  textarea:focus, input:focus {
    border-color: ${COLORS.blueDim};
    box-shadow: 0 0 0 1px ${COLORS.blueGlow};
  }
  textarea::placeholder, input::placeholder { color: ${COLORS.textDim}; font-style: italic; }

  .response-content h1, .response-content h2, .response-content h3 {
    font-family: 'Playfair Display', serif;
    color: ${COLORS.lightBlue};
    margin: 20px 0 10px;
    font-weight: 600;
  }
  .response-content h2 { font-size: 17px; border-bottom: 1px solid ${COLORS.border}; padding-bottom: 6px; }
  .response-content h3 { font-size: 15px; color: ${COLORS.cyan}; }
  .response-content p { margin: 10px 0; line-height: 1.75; font-size: 16px; }
  .response-content strong { color: ${COLORS.text}; font-weight: 600; }
  .response-content ol, .response-content ul { margin: 10px 0 10px 20px; }
  .response-content li { margin: 6px 0; line-height: 1.65; }
  .response-content em { color: ${COLORS.textMuted}; }
`;

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function TemisIA() {
  const [modoAtivo, setModoAtivo] = useState(MODOS[0]);
  const [input, setInput] = useState("");
  const [historico, setHistorico] = useState<Array<{role: "user" | "assistant"; content: string}>>([])
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [tokens, setTokens] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Persistência de conversas
  const {
    currentConversationId,
    setCurrentConversationId,
    createConversation: createConvDB,
    addMessage: addMessageDB,
    isLoaded: isConversationsLoaded,
  } = useConversationHistory();

  // tRPC mutation para análise jurídica
  const analyzeCase = trpc.juridical.analyze.useMutation();

  // tRPC mutation para exportar PDF
  const exportPdf = trpc.juridical.exportConversationPdf.useMutation();

  // Estado para exportação
  const [exporting, setExporting] = useState(false);

  // Função para exportar conversa em PDF
  const handleExportPdf = async () => {
    if (!currentConversationId) return;
    setExporting(true);
    try {
      const result = await exportPdf.mutateAsync({ conversationId: currentConversationId });
      if (result.success && result.content) {
        // Converter markdown para arquivo de download
        const element = document.createElement("a");
        const file = new Blob([result.content], { type: "text/markdown" });
        element.href = URL.createObjectURL(file);
        element.download = result.filename || "conversa.md";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        URL.revokeObjectURL(element.href);
      }
    } catch (error) {
      console.error("Erro ao exportar PDF:", error);
    } finally {
      setExporting(false);
    }
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalCSS;
    document.head.appendChild(style);
    return () => { if (style.parentNode) document.head.removeChild(style); };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [historico, loading]);

  // Inicializar conversa ao montar
  useEffect(() => {
    if (isConversationsLoaded && !currentConversationId) {
      createConvDB(`Análise ${modoAtivo.label}`, modoAtivo.id as any);
    }
  }, [isConversationsLoaded, modoAtivo, currentConversationId, createConvDB]);

  async function enviarMensagem() {
    if (!input.trim() || loading || !currentConversationId) return;
    const msg = input.trim();
    setInput("");
    setErro(null);
    setLoading(true);

    const novaMensagem = { role: "user" as const, content: msg };
    const novoHistorico = [...historico, novaMensagem];
    setHistorico(novoHistorico);

    // Salvar mensagem do usuário no banco
    await addMessageDB(currentConversationId, { role: "user", content: msg });

    try {
      // Chamar o procedimento tRPC
      const result = await analyzeCase.mutateAsync({
        question: msg,
        mode: modoAtivo.id as "adversarial" | "estrategico" | "probatorio" | "redacao" | "socratico",
        history: novoHistorico.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      });

      // Nota: Gemini não retorna tokens, apenas análise
      // Se precisar de contagem de tokens, seria necessário implementar no backend

      if (result.success) {
        const assistantMessage = { role: "assistant" as const, content: result.analysis };
        setHistorico([...novoHistorico, assistantMessage]);
        // Salvar resposta no banco
        await addMessageDB(currentConversationId, { role: "assistant", content: result.analysis });
      } else {
        setErro(result.analysis || "Erro ao processar análise jurídica");
      }
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'Erro desconhecido';
      setErro(errorMessage);
      console.error("[TemisIA] Erro ao enviar mensagem:", e);
    } finally {
      setLoading(false);
    }
  }

  function limpar() {
    setHistorico([]);
    setErro(null);
    setTokens(0);
  }

  // Mostrar loading se conversas ainda estão carregando
  if (!isConversationsLoaded) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.textMuted,
      }}>
        Carregando histórico de conversas...
      </div>
    );
  }

  // Mostrar loading se não houver conversa atual
  if (!currentConversationId) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.textMuted,
      }}>
        Criando nova conversa...
      </div>
    );
  }

  function renderMarkdown(text: string): string {
    return text
      .replace(/^### (.+)$/gm, "<h3>$1</h3>")
      .replace(/^## (.+)$/gm, "<h2>$1</h2>")
      .replace(/^# (.+)$/gm, "<h1>$1</h1>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
      .replace(/^- (.+)$/gm, "<li>$1</li>")
      .replace(/(<li>[\s\S]+?<\/li>)/g, "<ol>$1</ol>")
      .replace(/\n\n/g, "</p><p>")
      .replace(/^(?!<[holi])(.+)$/gm, "<p>$1</p>")
      .replace(/<p><\/p>/g, "");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: COLORS.bg }}>
      {/* HEADER */}
      <header style={{
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        background: COLORS.surface,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Logo sem balança */}
          <div style={{
            width: 36,
            height: 36,
            background: `linear-gradient(135deg, ${COLORS.lightBlue}, ${COLORS.blue})`,
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            color: "#ffffff",
            fontWeight: 900,
          }}></div>
          <div>
            <div className="serif" style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2, color: COLORS.lightBlue }}>
              Themisia
            </div>
            <div className="mono" style={{ fontSize: 11, fontWeight: 400, color: '#100f0f', letterSpacing: 0.5, textTransform: "none", marginTop: 4 }}>
              Sua Nova Sócia Digital
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {tokens > 0 && (
            <div className="mono" style={{ fontSize: 10, color: COLORS.textDim }}>
              <span style={{ color: COLORS.blueDim }}>{tokens.toLocaleString()}</span> tokens
            </div>
          )}
          {historico.length > 0 && (
            <>
              <button
                className="btn-ghost"
                onClick={handleExportPdf}
                disabled={exporting}
                title="Exportar conversa em PDF"
              >
                {exporting ? "Exportando..." : "Exportar PDF"}
              </button>
              <button className="btn-ghost" onClick={limpar}>Limpar sessão</button>
            </>
          )}
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* SIDEBAR — MODOS */}
        <aside style={{
          width: 260,
          borderRight: `1px solid ${COLORS.border}`,
          background: COLORS.surface,
          padding: "24px 0",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          flexShrink: 0,
        }}>
          <div className="mono" style={{
            fontSize: 9,
            color: COLORS.textDim,
            letterSpacing: 2,
            textTransform: "uppercase",
            padding: "0 20px 16px",
            borderBottom: `1px solid ${COLORS.border}`,
          }}>
            Módulos Operacionais
          </div>
          <div style={{ padding: "12px 12px 0" }}>
            {MODOS.map((modo) => (
              <button
                key={modo.id}
                onClick={() => { setModoAtivo(modo); limpar(); }}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: modoAtivo.id === modo.id ? modo.glow : "transparent",
                  border: modoAtivo.id === modo.id ? `1px solid ${modo.color}30` : "1px solid transparent",
                  borderLeft: modoAtivo.id === modo.id ? `3px solid ${modo.color}` : "3px solid transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  marginBottom: 4,
                  borderRadius: 2,
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                  if (modoAtivo.id !== modo.id) {
                    e.currentTarget.style.background = `${modo.glow}40`;
                    e.currentTarget.style.borderColor = `${modo.color}20`;
                  }
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                  if (modoAtivo.id !== modo.id) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "transparent";
                  }
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{modo.icon}</div>
                <div className="mono" style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, color: modo.color, marginBottom: 4 }}>
                  {modo.label}
                </div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.4 }}>
                  {modo.desc}
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* CHAT AREA */}
          <div style={{
            flex: 1,
            overflowY: "auto",
            padding: "24px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}>
            {historico.length === 0 ? (
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                textAlign: "center",
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{modoAtivo.icon}</div>
                <div className="serif" style={{ fontSize: 28, color: COLORS.lightBlue, marginBottom: 12, fontWeight: 700 }}>
                  {modoAtivo.label}
                </div>
                <div style={{ fontSize: 16, color: COLORS.textMuted, maxWidth: 400, lineHeight: 1.6 }}>
                  {modoAtivo.desc}
                </div>
              </div>
            ) : (
              historico.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                    animation: "fade-in-up 0.3s ease forwards",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "70%",
                      padding: "14px 16px",
                      background: msg.role === "user" ? COLORS.surfaceElevated : COLORS.surface,
                      border: `1px solid ${msg.role === "user" ? COLORS.borderAccent : COLORS.border}`,
                      borderLeft: msg.role === "user" ? `3px solid ${COLORS.lightBlue}` : `3px solid ${modoAtivo.color}`,
                      borderRadius: 2,
                    }}
                  >
                    <div
                      className="response-content"
                      dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                    />
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{
                  width: 8,
                  height: 8,
                  background: modoAtivo.color,
                  borderRadius: "50%",
                  animation: "blink 0.6s infinite",
                }} />
                <span style={{ color: COLORS.textMuted, fontSize: 14 }}>Processando...</span>
              </div>
            )}
            {erro && (
              <div style={{
                padding: "12px 16px",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: 2,
                color: "#fca5a5",
                fontSize: 14,
              }}>
                Erro: {erro}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* INPUT AREA */}
          <div style={{
            borderTop: `1px solid ${COLORS.border}`,
            padding: "20px 32px",
            background: COLORS.surface,
            display: "flex",
            gap: 12,
          }}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  enviarMensagem();
                }
              }}
              placeholder="Descreva seu caso jurídico..."
              style={{
                flex: 1,
                minHeight: 60,
                maxHeight: 120,
              }}
            />
            <button
              className="btn-primary"
              onClick={enviarMensagem}
              disabled={!input.trim() || loading}
              style={{ alignSelf: "flex-end", padding: "10px 24px" }}
            >
              Enviar
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
