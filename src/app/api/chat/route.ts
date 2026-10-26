import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";
import { openai } from "@ai-sdk/openai";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chat/system-prompt";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { chatRequestSchema } from "@/lib/validation/chat";
import { site } from "@/lib/site";

export const maxDuration = 60;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = await rateLimit(ip);
  if (!limit.success) {
    return new Response("Too many requests. Please try again in a few minutes.", {
      status: 429,
    });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return new Response("Invalid request body.", { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(json);
  if (!parsed.success) {
    return new Response("Invalid message format.", { status: 400 });
  }

  const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken);
  if (!turnstileOk) {
    return new Response("Verification failed.", { status: 403 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return new Response(
      `The assistant is temporarily unavailable. Explore /products, /research, start a project at /contact, or write ${site.email}.`,
      { status: 503 },
    );
  }

  const messages = parsed.data.messages as unknown as UIMessage[];
  const modelId = process.env.OPENAI_CHAT_MODEL || "gpt-4.1-mini";

  try {
    const modelMessages = await convertToModelMessages(messages);
    const result = streamText({
      model: openai(modelId),
      system: CHAT_SYSTEM_PROMPT,
      messages: modelMessages,
      temperature: 0.4,
      maxOutputTokens: 700,
    });

    return result.toUIMessageStreamResponse();
  } catch {
    return new Response(
      `I cannot respond just now. Write to ${site.email} or start a project at /contact.`,
      { status: 502 },
    );
  }
}
