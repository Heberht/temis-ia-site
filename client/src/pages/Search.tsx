import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Send, Loader2, Copy, Check, Trash2, Plus, Menu, X, Edit2, Save, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConversationHistory } from "@/hooks/useConversationHistory";
import { trpc } from "@/lib/trpc";
import ThemisiaLogoBrand from "@/components/ThemisiaLogoBrand";
import ThemisiaLogoSimple from "@/components/ThemisiaLogoSimple";
import MobileMenu from "@/components/MobileMenu";

export default function Search() {
  const [, setLocation] = useLocation();
  const {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    createConversation,
    addMessage,
    getCurrentConversation,
    deleteConversation,
    clearAllConversations,
    renameConversation,
    isLoaded,
  } = useConversationHistory();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // tRPC mutation para análise jurídica
  const analyzeCase = trpc.juridical.analyze.useMutation();

  // tRPC mutation para exportar PDF
  const exportPdf = trpc.juridical.exportConversationPdf.useMutation();

  const currentConversation = getCurrentConversation();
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

  // Inicializar com uma nova conversa se não houver nenhuma
  useEffect(() => {
    if (isLoaded && !currentConversationId) {
      createConversation();
    }
  }, [isLoaded, currentConversationId, createConversation]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentConversation?.messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading || !currentConversationId) return;

    const userMessage = input.trim();
    setInput("");
    setError(null);
    setLoading(true);

    // Adicionar mensagem do usuário
    addMessage(currentConversationId, { role: "user", content: userMessage });

    try {
      // Converter histórico para o formato esperado pelo tRPC
      const history = (currentConversation?.messages || []).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

      // Chamar o procedimento tRPC
      const result = await analyzeCase.mutateAsync({
        question: userMessage,
        history,
      });

      if (result.success) {
        addMessage(currentConversationId, {
          role: "assistant",
          content: result.analysis,
        });
      } else {
        setError(result.analysis || "Erro ao processar análise jurídica");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMessage);
      console.error("[Search] Erro ao enviar mensagem:", err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatText = (text: string) => {
    return text
      .replace(/^### (.+)$/gm, "<h3 class='text-lg font-bold mt-4 mb-2'>$1</h3>")
      .replace(/^## (.+)$/gm, "<h2 class='text-xl font-bold mt-4 mb-2'>$1</h2>")
      .replace(/^# (.+)$/gm, "<h1 class='text-2xl font-bold mt-4 mb-2'>$1</h1>")
      .replace(/\*\*(.+?)\*\*/g, "<strong class='font-bold'>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em class='italic'>$1</em>")
      .replace(/^\d+\. (.+)$/gm, "<li class='ml-4'>$1</li>")
      .replace(/^- (.+)$/gm, "<li class='ml-4'>$1</li>")
      .replace(/(<li[\s\S]+?<\/li>)/g, "<ul class='list-disc'>$1</ul>")
      .replace(/\n\n/g, "</p><p class='my-3'>");
  };

  const handleStartNewConversation = () => {
    createConversation();
    setSidebarOpen(false);
  };

  const handleRenameConversation = (id: number) => {
    if (editingTitle.trim()) {
      renameConversation(id, editingTitle);
      setEditingId(null);
      setEditingTitle("");
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando histórico...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200">
            <button
              onClick={handleStartNewConversation}
              className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium"
            >
              <Plus className="w-4 h-4" />
              Nova Conversa
            </button>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {conversations.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">Nenhuma conversa ainda</p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`group p-3 rounded-lg cursor-pointer transition ${
                    currentConversationId === conv.id
                      ? "bg-blue-100 border border-blue-300"
                      : "hover:bg-gray-100 border border-transparent"
                  }`}
                >
                  {editingId === conv.id ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                      <button
                        onClick={() => handleRenameConversation(conv.id)}
                        className="p-1 hover:bg-gray-200 rounded"
                      >
                        <Save className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => setCurrentConversationId(conv.id)}
                        className="w-full text-left"
                      >
                        <p className="text-sm font-medium text-gray-900 truncate">{conv.title}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(conv.updatedAt).toLocaleDateString("pt-BR")}
                        </p>
                      </button>
                      <div className="flex gap-1 mt-2 opacity-0 group-hover:opacity-100 transition">
                        <button
                          onClick={() => {
                            setEditingId(conv.id);
                            setEditingTitle(conv.title);
                          }}
                          className="p-1 hover:bg-gray-200 rounded flex-1"
                          title="Renomear"
                        >
                          <Edit2 className="w-3 h-3 text-gray-600" />
                        </button>
                        <button
                          onClick={() => deleteConversation(conv.id)}
                          className="p-1 hover:bg-red-100 rounded flex-1"
                          title="Deletar"
                        >
                          <Trash2 className="w-3 h-3 text-red-600" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Sidebar Footer */}
          {conversations.length > 0 && (
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={clearAllConversations}
                className="w-full text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded transition"
              >
                Limpar Tudo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLocation("/home")}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
                title="Home"
              >
                <span className="text-lg">🏠</span>
              </button>
              <button
                onClick={() => setLocation("/")}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
                title="Voltar para página inicial"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
            </div>
              <button onClick={() => setLocation("/home")} className="hover:opacity-80 transition">
                <ThemisiaLogoSimple />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {currentConversationId && currentConversation?.messages && currentConversation.messages.length > 0 && (
                <button
                  onClick={handleExportPdf}
                  disabled={exporting}
                  className="p-2 hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
                  title="Exportar conversa em PDF"
                >
                  {exporting ? (
                    <Loader2 className="w-5 h-5 text-gray-600 animate-spin" />
                  ) : (
                    <Download className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              )}
              <Button
                onClick={() => setLocation("/app")}
                variant="outline"
                className="hidden md:inline-flex text-blue-600 border-blue-600 hover:bg-blue-50"
              >
                Plataforma Completa
              </Button>
              <MobileMenu />
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 overflow-y-auto">
          {!currentConversation || currentConversation.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-20">
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white text-4xl">⚖</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Bem-vindo ao Assistente Jurídico
                  </h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Faça perguntas sobre direito brasileiro e receba análises detalhadas e fundamentadas
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
                  <button
                    onClick={() => setInput("Quais são os direitos do consumidor no Brasil?")}
                    className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition text-left"
                  >
                    <p className="font-semibold text-gray-900">Direitos do Consumidor</p>
                    <p className="text-sm text-gray-600 mt-1">Saiba mais sobre proteção ao consumidor</p>
                  </button>
                  <button
                    onClick={() => setInput("Como funciona a sucessão hereditária no direito civil brasileiro?")}
                    className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition text-left"
                  >
                    <p className="font-semibold text-gray-900">Direito Sucessório</p>
                    <p className="text-sm text-gray-600 mt-1">Entenda sobre herança e sucessão</p>
                  </button>
                  <button
                    onClick={() => setInput("Quais são os requisitos para uma ação trabalhista?")}
                    className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition text-left"
                  >
                    <p className="font-semibold text-gray-900">Direito Trabalhista</p>
                    <p className="text-sm text-gray-600 mt-1">Informações sobre ações trabalhistas</p>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {currentConversation.messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-2xl rounded-lg p-4 ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-white border border-gray-200 text-gray-900 rounded-bl-none shadow-sm"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="flex justify-between items-start gap-4">
                        <div
                          className="prose prose-sm max-w-none"
                          dangerouslySetInnerHTML={{ __html: formatText(msg.content) }}
                        />
                        <button
                          onClick={() => copyToClipboard(msg.content, idx)}
                          className="p-2 hover:bg-gray-100 rounded transition flex-shrink-0 mt-1"
                          title="Copiar resposta"
                        >
                          {copiedId === idx ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 text-gray-900 rounded-lg rounded-bl-none shadow-sm p-4">
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  </div>
                </div>
              )}
              {error && (
                <div className="flex justify-start">
                  <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 max-w-2xl">
                    <p className="font-semibold">Erro:</p>
                    <p className="text-sm mt-1">{error}</p>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}
            <div className="flex gap-3">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Faça uma pergunta sobre direito brasileiro..."
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={3}
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
