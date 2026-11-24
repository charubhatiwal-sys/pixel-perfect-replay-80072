
import { createFileRoute } from "@tanstack/react-router";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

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

          const apiKey = process.env.GEMINI_API_KEY;

          if (!apiKey) {
            return Response.json(
              { error: "Gemini API key is not configured." },
              { status: 500 }
            );
          }

          const { buildAssistantInstructions } =
            await import("@/lib/assistant-prompt");

          const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey,
              },
              body: JSON.stringify({
                systemInstruction: {
                  parts: [
                    {
                      text: buildAssistantInstructions(),
                    },
                  ],
                },
                contents: turns.map((turn) => ({
                  role: turn.role === "assistant" ? "model" : "user",
                  parts: [{ text: turn.content }],
                })),
                generationConfig: {
                  temperature: 0.4,
                  maxOutputTokens: 1200,
                },
              }),
              signal: request.signal,
            }
          );

          if (!response.ok) {
            const errorDetails = await response.text();
            console.error(
              "Gemini API error:",
              response.status,
              errorDetails
            );

            return Response.json(
              {
                error:
                  response.status === 429
                    ? "Gemini usage limit reached. Please try again later."
                    : "Gemini could not generate an answer. Please try again.",
              },
              { status: response.status === 429 ? 429 : 502 }
            );
          }

          const result = await response.json();

          const answer =
            result.candidates?.[0]?.content?.parts
              ?.map((part: { text?: string }) => part.text || "")
              .join("")
              .trim() || "";

          if (!answer) {
            return Response.json(
              { error: "Gemini returned an empty response." },
              { status: 502 }
            );
          }

          return new Response(answer, {
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
            },
          });
        } catch (error) {
          console.error("Assistant error:", error);

          return Response.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
          );
        }
      },
    },
  },
});
