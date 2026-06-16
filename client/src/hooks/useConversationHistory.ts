import { useState, useEffect, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface Conversation {
  id: number;
  title: string;
  messages: Message[];
  mode: "adversarial" | "estrategico" | "probatorio" | "redacao" | "socratico";
  createdAt: Date;
  updatedAt: Date;
}

const STORAGE_KEY = "themis_conversations_local";

export function useConversationHistory() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // tRPC queries e mutations
  const listConversations = trpc.juridical.listConversations.useQuery(undefined, {
    enabled: false,
  });
  const getConversation = trpc.juridical.getConversation.useQuery(
    { conversationId: currentConversationId || 0 },
    { enabled: false }
  );
  const createConvMutation = trpc.juridical.createConversation.useMutation();
  const addMessageMutation = trpc.juridical.addMessage.useMutation();
  const updateTitleMutation = trpc.juridical.updateConversationTitle.useMutation();
  const deleteConvMutation = trpc.juridical.deleteConversation.useMutation();

  // Carregar conversas ao montar
  useEffect(() => {
    const loadConversations = async () => {
      try {
        setIsSyncing(true);
        const result = await listConversations.refetch();
        if (result.data?.success && result.data.conversations) {
          const convs = result.data.conversations.map((conv) => ({
            id: conv.id,
            title: conv.title,
            messages: [],
            mode: conv.mode as "adversarial" | "estrategico" | "probatorio" | "redacao" | "socratico",
            createdAt: new Date(conv.createdAt),
            updatedAt: new Date(conv.updatedAt),
          }));
          setConversations(convs);

          // Tentar recuperar ID da última conversa do localStorage
          const lastConvId = localStorage.getItem(`${STORAGE_KEY}_last`);
          if (lastConvId && convs.some((c) => c.id === parseInt(lastConvId))) {
            setCurrentConversationId(parseInt(lastConvId));
          }
        }
      } catch (error) {
        console.error("Erro ao carregar conversas:", error);
        // Fallback para localStorage se houver erro
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            setConversations(JSON.parse(stored));
          }
        } catch (e) {
          console.error("Erro ao carregar do localStorage:", e);
        }
      } finally {
        setIsSyncing(false);
        setIsLoaded(true);
      }
    };

    loadConversations();
  }, []);

  // Salvar ID da conversa atual no localStorage
  useEffect(() => {
    if (currentConversationId) {
      localStorage.setItem(`${STORAGE_KEY}_last`, currentConversationId.toString());
    }
  }, [currentConversationId]);

  const createConversation = useCallback(
    async (title?: string, mode: "adversarial" | "estrategico" | "probatorio" | "redacao" | "socratico" = "adversarial"): Promise<number | null> => {
      try {
        const result = await createConvMutation.mutateAsync({
          title: title || "Nova Conversa",
          mode,
        });

        if (result.success && result.conversation) {
          const newConv: Conversation = {
            id: result.conversation.id,
            title: result.conversation.title,
            messages: [],
            mode: result.conversation.mode as any,
            createdAt: new Date(result.conversation.createdAt),
            updatedAt: new Date(result.conversation.updatedAt),
          };

          setConversations((prev) => [newConv, ...prev]);
          setCurrentConversationId(result.conversation!.id);
          return result.conversation.id;
        }
      } catch (error) {
        console.error("Erro ao criar conversa:", error);
      }
      return null;
    },
    [createConvMutation]
  );

  const addMessage = useCallback(
    async (conversationId: number, message: Message) => {
      // Atualizar UI imediatamente (otimistic update)
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === conversationId
            ? {
                ...conv,
                messages: [...conv.messages, message],
                updatedAt: new Date(),
              }
            : conv
        )
      );

      // Salvar no banco de dados
      try {
        await addMessageMutation.mutateAsync({
          conversationId,
          role: message.role,
          content: message.content,
        });
      } catch (error) {
        console.error("Erro ao adicionar mensagem:", error);
      }
    },
    [addMessageMutation]
  );

  const getCurrentConversation = useCallback((): Conversation | null => {
    if (!currentConversationId) return null;
    return conversations.find((conv) => conv.id === currentConversationId) || null;
  }, [conversations, currentConversationId]);

  const deleteConversation = useCallback(
    async (conversationId: number) => {
      try {
        await deleteConvMutation.mutateAsync({ conversationId });
        setConversations((prev) => prev.filter((conv) => conv.id !== conversationId));
        if (currentConversationId === conversationId) {
          setCurrentConversationId(null);
        }
      } catch (error) {
        console.error("Erro ao deletar conversa:", error);
      }
    },
    [currentConversationId, deleteConvMutation]
  );

  const clearAllConversations = useCallback(async () => {
    try {
      // Deletar todas as conversas
      for (const conv of conversations) {
        await deleteConvMutation.mutateAsync({ conversationId: conv.id });
      }
      setConversations([]);
      setCurrentConversationId(null);
    } catch (error) {
      console.error("Erro ao limpar conversas:", error);
    }
  }, [conversations, deleteConvMutation]);

  const renameConversation = useCallback(
    async (conversationId: number, newTitle: string) => {
      try {
        await updateTitleMutation.mutateAsync({
          conversationId,
          title: newTitle,
        });

        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === conversationId
              ? { ...conv, title: newTitle, updatedAt: new Date() }
              : conv
          )
        );
      } catch (error) {
        console.error("Erro ao renomear conversa:", error);
      }
    },
    [updateTitleMutation]
  );

  return {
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
    isSyncing,
  };
}
