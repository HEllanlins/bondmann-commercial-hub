import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CalendarDays, Building2, Route, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { askHub } from "@/lib/hub/ai.functions";
import { supabase } from "@/integrations/supabase/client";

type ChatMessage = {
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
  action?: string | null;
};
const moduleKeys: Record<string, string> = {
  Dashboard: "dashboard",
  Prospecção: "prospeccao",
  Empresas: "clientes",
  Rotas: "rotas",
  CRM: "crm",
  Visitas: "visitas",
  "Follow-ups": "followups",
  Produtos: "catalogo",
  Relatórios: "relatorios",
};
const suggestions = [
  { text: "Qual minha próxima visita?", label: "Próxima visita", icon: CalendarDays },
  { text: "Como cadastrar um novo cliente?", label: "Cadastrar cliente", icon: Building2 },
  { text: "Como faço para criar uma rota?", label: "Criar uma rota", icon: Route },
];

export function HubAssistant() {
  const ask = useServerFn(askHub);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [allowedMods, setAllowedMods] = useState<string[]>([]);
  useEffect(() => {
    let active = true;
    void Promise.all(
      Object.entries(moduleKeys).map(async ([name, key]) => {
        const result = await supabase.rpc("can_use_feature", { _key: key });
        return !result.error && result.data ? name : null;
      }),
    ).then((result) => {
      if (active)
        setAllowedMods([
          ...result.filter((name): name is string => name !== null),
          "Configurações",
        ]);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    const update = () => {
      document.documentElement.style.setProperty(
        "--app-viewport-height",
        `${viewport?.height ?? window.innerHeight}px`,
      );
      document.documentElement.dataset["keyboard"] =
        viewport && window.innerHeight - viewport.height > 150 ? "open" : "closed";
    };
    update();
    viewport?.addEventListener("resize", update);
    return () => {
      viewport?.removeEventListener("resize", update);
      document.documentElement.style.removeProperty("--app-viewport-height");
      delete document.documentElement.dataset["keyboard"];
    };
  }, []);
  function openModule(name: string) {
    if (allowedMods.includes(name)) void navigate({ to: "/painel", search: { modulo: name } });
  }
  async function send(value: string, retry = false) {
    if (loading || (!value.trim() && !retry)) return;
    const next: ChatMessage[] = retry
      ? messages
      : [...messages, { role: "user", parts: [{ type: "text", text: value.trim() }] }];
    setMessages(next);
    setText("");
    setError(null);
    setLoading(true);
    inputRef.current?.focus({ preventScroll: true });
    try {
      const result = await ask({
        data: {
          messages: next.map((message) => ({
            role: message.role,
            content: message.parts.map((part) => part.text).join(""),
          })),
        },
      });
      if (result.error || !result.content) {
        setError(result.error || "O assistente não retornou uma resposta.");
        return;
      }
      setMessages([
        ...next,
        {
          role: "assistant",
          parts: [{ type: "text", text: result.content }],
          action: result.action,
        },
      ]);
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : "Não foi possível conectar ao assistente. Tente novamente mais tarde.",
      );
    } finally {
      setLoading(false);
      if (!document.querySelector('[role="dialog"]'))
        inputRef.current?.focus({ preventScroll: true });
    }
  }
  return (
    <section
      aria-label="Assistente Bondmann"
      className="hub-assistant flex min-h-0 max-w-3xl flex-col overflow-hidden rounded-md border border-border bg-card"
    >
      <div className="flex shrink-0 items-center gap-3 border-b border-border p-4">
        <img src="/icons/icon-192.png" alt="" className="size-10 shrink-0 rounded-md" />
        <div className="min-w-0">
          <h2 className="text-base font-bold">Assistente Bondmann</h2>
          <p className="text-xs text-steel">Seu apoio na rotina comercial</p>
        </div>
      </div>
      <nav
        aria-label="Atalhos do assistente"
        className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto border-b border-border p-3"
      >
        {allowedMods.map((name) => (
          <Button
            key={name}
            size="sm"
            variant="ghost"
            className="shrink-0 rounded-md"
            onClick={() => openModule(name)}
          >
            {name}
            <ArrowUpRight className="size-3" />
          </Button>
        ))}
      </nav>
      <Conversation className="min-h-0">
        <ConversationContent className="gap-5 p-4 sm:p-6">
          {!messages.length ? (
            <div className="py-5">
              <img src="/icons/icon-192.png" alt="" className="mb-5 size-12 rounded-md" />
              <h3 className="text-xl font-bold">Vamos organizar seu dia?</h3>
              <div className="mt-6 grid gap-2">
                {suggestions.map(({ text: question, label, icon: Icon }) => (
                  <Button
                    key={question}
                    variant="outline"
                    className="h-12 justify-start rounded-md"
                    onClick={() => void send(question)}
                  >
                    <Icon className="text-aqua" />
                    {label}
                    <ArrowUpRight className="ml-auto" />
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <Message key={index} from={message.role}>
                <MessageContent className="break-words leading-relaxed">
                  {message.parts.map((part, partIndex) => (
                    <MessageResponse key={partIndex}>{part.text}</MessageResponse>
                  ))}
                  {message.action && allowedMods.includes(message.action) ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 w-fit rounded-md"
                      onClick={() => {
                        if (message.action) openModule(message.action);
                      }}
                    >
                      Abrir {message.action}
                      <ArrowUpRight />
                    </Button>
                  ) : null}
                </MessageContent>
              </Message>
            ))
          )}
          {loading ? (
            <Shimmer className="text-sm" aria-live="polite">
              Consultando seus dados…
            </Shimmer>
          ) : null}
          {error ? (
            <div role="alert" className="border-l-2 border-destructive pl-3">
              <p className="text-sm text-destructive">{error}</p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2"
                onClick={() => void send("", true)}
              >
                <RotateCcw />
                Tentar novamente
              </Button>
            </div>
          ) : null}
        </ConversationContent>
        <ConversationScrollButton aria-label="Ver mensagens recentes" />
      </Conversation>
      <div className="shrink-0 border-t border-border bg-card p-3">
        <PromptInput onSubmit={({ text: value }) => send(value)}>
          <PromptInputTextarea
            ref={inputRef}
            aria-label="Mensagem para o assistente"
            placeholder="Pergunte ao Bondmann…"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="min-h-12 text-base"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit
              aria-label={loading ? "Consultando" : "Enviar"}
              status={loading ? "submitted" : "ready"}
              disabled={loading || !text.trim()}
              className="size-10 rounded-md"
            >
              {loading ? undefined : <Send />}
            </PromptInputSubmit>
          </PromptInputFooter>
        </PromptInput>
      </div>
    </section>
  );
}
