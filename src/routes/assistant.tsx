import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Bot, Sparkles, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface AssistantSearch {
  q?: string;
}

export const Route = createFileRoute("/assistant")({
  validateSearch: (s: Record<string, unknown>): AssistantSearch =>
    typeof s["q"] === "string" && s["q"].trim() ? { q: s["q"].slice(0, 500) } : {},
  head: () => ({
    meta: [
      { title: "AI Admission Assistant — CampusCompare AI" },
      { name: "description", content: "Ask an AI assistant about Rajasthan colleges, courses, entrance exams and how to choose the right campus." },
      { property: "og:title", content: "AI Admission Assistant — CampusCompare AI" },
      { property: "og:description", content: "Plain-language answers about Rajasthan colleges, courses and admissions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assistant,
});

interface Turn {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Which engineering colleges are in Jaipur?",
  "Compare JECRC University and Manipal University Jaipur",
  "Which exams do I need for B.Tech admission in Rajasthan?",
  "Best options for BCA on a low budget?",
];

function Assistant() {
  const { q } = Route.useSearch();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const sentInitial = useRef(false);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const user: Turn = { id: crypto.randomUUID(), role: "user", content };
    const replyId = crypto.randomUUID();
    const history = [...turns, user];
    setTurns([...history, { id: replyId, role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;
    const setReply = (fn: (prev: string) => string) =>
      setTurns((all) => all.map((t) => (t.id === replyId ? { ...t, content: fn(t.content) } : t)));

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content: c }) => ({ role, content: c })) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => null)) as { error?: string } | null;
        setReply(() => err?.error ?? "Sorry, I couldn't answer right now. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setReply((prev) => prev + chunk);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setReply(() => "Sorry, something went wrong. Please try again.");
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  useEffect(() => {
    if (q && !sentInitial.current) {
      sentInitial.current = true;
      void send(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const last = turns.at(-1);
  const waiting = busy && last?.role === "assistant" && last.content === "";

  return (
    <>
      <PageHeader
        eyebrow="AI Assistant"
        title="Ask about any Rajasthan campus"
        description="Get plain-language guidance on courses, entrance exams and choosing a college. Always confirm fees and cut-offs on official websites."
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex h-[min(70vh,680px)] flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
          <Conversation>
            <ConversationContent>
              {turns.length === 0 ? (
                <ConversationEmptyState
                  icon={<Bot className="size-10 text-violet" aria-hidden />}
                  title="Hi! I'm CampusCompare AI"
                  description="Ask me anything about colleges and universities in Rajasthan."
                />
              ) : (
                turns.map((t) => (
                  <Message key={t.id} from={t.role}>
                    <MessageContent>
                      {t.role === "assistant" ? (
                        t.content ? <MessageResponse isAnimating={busy && t.id === last?.id}>{t.content}</MessageResponse> : null
                      ) : (
                        <p className="whitespace-pre-wrap">{t.content}</p>
                      )}
                    </MessageContent>
                  </Message>
                ))
              )}
              {waiting && <Shimmer className="text-sm">Thinking…</Shimmer>}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t p-3 sm:p-4">
            {turns.length === 0 && (
              <Suggestions className="mb-3">
                {SUGGESTIONS.map((s) => (
                  <Suggestion key={s} suggestion={s} onClick={(v) => void send(v)} />
                ))}
              </Suggestions>
            )}
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder="Ask about courses, admissions or comparing colleges…"
                aria-label="Your question"
                className="max-h-40 min-h-11 resize-none"
              />
              {busy ? (
                <Button type="button" size="icon" variant="outline" onClick={() => abortRef.current?.abort()} aria-label="Stop answer">
                  <Square className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button type="submit" size="icon" variant="hero" disabled={!input.trim()} aria-label="Send question">
                  <ArrowUp className="size-4" aria-hidden />
                </Button>
              )}
            </form>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Sparkles className="size-3" aria-hidden /> AI answers can be wrong. Check official websites, NAAC and NIRF before deciding.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
