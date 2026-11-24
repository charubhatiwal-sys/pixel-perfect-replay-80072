import { createFileRoute } from "@tanstack/react-router";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

function parseBody(raw: unknown): ChatTurn[] | null {
  if (!raw || typeof raw !== "object" || !Array.isArray((raw as { messages?: unknown }).messages)) return null;
  const msgs = (raw as { messages: unknown[] }).messages;
  const out: ChatTurn[] = [];
  for (const m of msgs.slice(-MAX_TURNS)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (text) out.push({ role, content: text });
  }
  if (out.length === 0 || out[out.length - 1]?.role !== "user") return null;
  return out;
}

export const Route = createFileRoute("/api/assistant")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }
        const turns = parseBody(body);
        if (!turns) return Response.json({ error: "Invalid messages" }, { status: 400 });

        const { streamResponse, GatewayError, RateLimitError, PaymentRequiredError } = await import("@lovable.dev/ai-gateway");
        const { buildAssistantInstructions } = await import("@/lib/assistant-prompt");

        try {
          const stream = await streamResponse(
            {
              model: "openai/gpt-6-astra",
              instructions: buildAssistantInstructions(),
              input: turns.map((t) =>
                t.role === "assistant"
                  ? { role: "assistant" as const, content: [{ type: "output_text" as const, text: t.content }] }
                  : { role: "user" as const, content: t.content },
              ),
            },
            { signal: request.signal },
          );

          const encoder = new TextEncoder();
          const readable = new ReadableStream<Uint8Array>({
            async start(controller) {
              try {
                for await (const ev of stream) {
                  if (ev && typeof ev === "object" && "type" in ev && ev.type === "response.output_text.delta" && "delta" in ev) {
                    controller.enqueue(encoder.encode(String(ev.delta)));
                  }
                }
              } catch (err) {
                console.error("assistant stream error", err);
                controller.enqueue(encoder.encode("\n\n_Sorry — the answer was interrupted. Please try again._"));
              } finally {
                controller.close();
              }
            },
          });
          return new Response(readable, {
            headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
          });
        } catch (err) {
          console.error("assistant error", err);
          if (err instanceof RateLimitError) return Response.json({ error: "The assistant is busy right now. Please wait a moment and try again." }, { status: 429 });
          if (err instanceof PaymentRequiredError) return Response.json({ error: "The assistant is temporarily unavailable (AI credits exhausted)." }, { status: 402 });
          if (err instanceof GatewayError) return Response.json({ error: "The assistant couldn't answer right now. Please try again." }, { status: 502 });
          return Response.json({ error: "Something went wrong." }, { status: 500 });
        }
      },
    },
  },
});
