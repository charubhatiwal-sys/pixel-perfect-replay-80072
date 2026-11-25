
import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

function answerError(error: unknown): string {
  if (error instanceof GatewayError) {
    console.error("Assistant AI error", { code: error.code, status: error.httpStatus, ids: error.ids });
    if (error.httpStatus === 402) return "AI credits are unavailable. Please ask the site owner to add credits.";
    if (error.httpStatus === 429) return "The assistant is busy. Please try again in a moment.";
  } else {
    console.error("Assistant request failed");
  }
  return "I couldn't finish answering right now. Please try again.";
}

function parseBody(raw: unknown): ChatTurn[] | null {
  if (
    !raw ||
    typeof raw !== "object" ||
    !Array.isArray((raw as { messages?: unknown }).messages)
  ) return null;

  const msgs = (raw as { messages: unknown[] }).messages;
  const out: ChatTurn[] = [];

  for (const m of msgs.slice(-MAX_TURNS)) {
    if (!m || typeof m !== "object") return null;

    const { role, content } = m as {
      role?: unknown;
      content?: unknown;
    };

    if (
      (role !== "user" && role !== "assistant") ||
      typeof content !== "string"
    ) return null;

    const text = content.trim().slice(0, MAX_CHARS);
    if (text) out.push({ role, content: text });
  }

  if (out.length === 0 || out[out.length - 1]?.role !== "user") {
    return null;
  }

  return out;
}

export const Route = createFileRoute("/api/assistant")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body: unknown = await request.json();
          const turns = parseBody(body);

          if (!turns) {
            return Response.json(
              { error: "Invalid messages" },
              { status: 400 }
            );
          }

          const { buildAssistantInstructions } =
            await import("@/lib/assistant-prompt");
          const stream = await streamResponse(
            {
              model: "openai/gpt-6-astra",
              instructions: buildAssistantInstructions(),
              input: turns.map(({ role, content }) => ({ role, content })),
              reasoning: { effort: "low" },
              max_output_tokens: 1200,
            },
            { signal: request.signal },
          );
          const encoder = new TextEncoder();
          const answer = new ReadableStream<Uint8Array>({
            async start(controller) {
              let hasText = false;
              try {
                for await (const event of stream) {
                  if (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") {
                    hasText = true;
                    controller.enqueue(encoder.encode(event.delta));
                  }
                }
                if (!hasText && !request.signal.aborted) {
                  controller.enqueue(encoder.encode("I couldn't produce an answer. Please try again."));
                }
              } catch (error) {
                if (!request.signal.aborted) controller.enqueue(encoder.encode(`\n\n${answerError(error)}`));
              } finally {
                controller.close();
              }
            },
          });
          return new Response(answer, {
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
            },
          });
        } catch (error) {
          return Response.json(
            { error: answerError(error) },
            { status: error instanceof GatewayError && error.httpStatus === 429 ? 429 : 502 }
          );
        }
      },
    },
  },
});
