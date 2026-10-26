"use client";

import { DefaultChatTransport, type UIMessage } from "ai";
import { useChat } from "@ai-sdk/react";
import { ArrowUp, Minus, Sparkles, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  SUGGESTED_PROMPTS,
  WELCOME_MESSAGE,
  detectCommercialIntent,
} from "@/lib/chat/system-prompt";
import { renderAssistantMarkdown } from "@/components/chat/render-message";
import { cn } from "@/lib/utils";

function messageText(message: UIMessage): string {
  return message.parts
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join("");
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [commercial, setCommercial] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const tokenRef = useRef("");
  const tokenWaiter = useRef<((token: string) => void) | null>(null);
  const widgetId = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        prepareSendMessagesRequest: ({ messages, body, headers, credentials, api }) => ({
          api,
          headers,
          credentials,
          body: {
            ...(body as object | undefined),
            messages,
            turnstileToken: tokenRef.current || undefined,
          },
        }),
      }),
    [],
  );

  const { messages, sendMessage, status, error, stop } = useChat({
    transport,
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, status, open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open || !siteKey) return;

    let cancelled = false;

    function renderWidget() {
      if (cancelled || !turnstileRef.current || !window.turnstile || widgetId.current || !siteKey) {
        return;
      }
      widgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        callback: (token: string) => {
          tokenRef.current = token;
          tokenWaiter.current?.(token);
          tokenWaiter.current = null;
        },
        "error-callback": () => {
          tokenRef.current = "";
        },
        appearance: "interaction-only",
        theme: "auto",
        size: "flexible",
      });
    }

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
      );
      if (existing) {
        existing.addEventListener("load", renderWidget);
      } else {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
        script.async = true;
        script.onload = renderWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [open, siteKey]);

  async function refreshTurnstileToken() {
    if (!siteKey) return true;

    const started = Date.now();
    while (!widgetId.current || !window.turnstile) {
      if (Date.now() - started > 8000) return false;
      await new Promise((resolve) => window.setTimeout(resolve, 150));
    }

    return await new Promise<boolean>((resolve) => {
      const timer = window.setTimeout(() => resolve(Boolean(tokenRef.current)), 8000);
      tokenWaiter.current = (value) => {
        window.clearTimeout(timer);
        resolve(Boolean(value));
      };
      tokenRef.current = "";
      window.turnstile?.reset(widgetId.current!);
    });
  }

  async function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const verified = await refreshTurnstileToken();
    if (!verified) return;
    if (detectCommercialIntent(trimmed)) setCommercial(true);
    sendMessage({ text: trimmed });
    setInput("");
  }

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[60] sm:right-6 sm:bottom-6">
      {open ? (
        <section
          className="pointer-events-auto flex h-[min(640px,78vh)] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-sm border border-line bg-bg-elev shadow-[var(--shadow)]"
          aria-label="RimansTech Atelier assistant"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="relative h-8 w-8 overflow-hidden rounded-sm border border-line">
                <Image
                  src="/images/brand-mark.png"
                  alt=""
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-lg leading-none text-fg">The Atelier</p>
                <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-gold">
                  RimansTech Industries
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-fg"
                aria-label="Minimise assistant"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-fg"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            <article className="max-w-[92%]">
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold">Atelier</p>
              <p className="mt-2 text-sm leading-6 text-fg/90">{WELCOME_MESSAGE}</p>
            </article>

            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-2 pt-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => submit(prompt)}
                    className="rounded-full border border-line px-3 py-1.5 text-left text-[11px] tracking-[0.04em] text-muted transition-colors hover:border-gold hover:text-gold"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map((message) => {
              const text = messageText(message);
              if (!text) return null;
              const isUser = message.role === "user";
              return (
                <article
                  key={message.id}
                  className={cn("max-w-[92%]", isUser && "ml-auto text-right")}
                >
                  <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                    {isUser ? "You" : "Atelier"}
                  </p>
                  <div
                    className={cn(
                      "mt-2 text-sm leading-6",
                      isUser ? "whitespace-pre-wrap text-fg" : "text-fg/90",
                    )}
                  >
                    {isUser ? text : renderAssistantMarkdown(text)}
                  </div>
                </article>
              );
            })}

            {busy ? (
              <p className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-muted">
                <span className="inline-flex gap-1">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-gold" />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-gold [animation-delay:120ms]" />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-gold [animation-delay:240ms]" />
                </span>
                Composing
              </p>
            ) : null}

            {error ? (
              <p className="text-sm leading-6 text-muted">
                {error.message ||
                  "The assistant could not reply just now. You can write to hello@rimanstech.com or start a project."}
              </p>
            ) : null}

            {commercial ? (
              <Link
                href="/contact"
                className="block rounded-sm border border-gold/40 bg-bg px-4 py-3 text-[11px] tracking-[0.16em] uppercase text-gold transition-colors hover:bg-gold hover:text-[#1c1915]"
              >
                Start a project →
              </Link>
            ) : null}
          </div>

          <form
            className="border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
          >
            <div className="flex items-end gap-2 rounded-sm border border-line bg-bg px-3 py-2 focus-within:border-gold">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit(input);
                  }
                }}
                rows={1}
                placeholder="Ask the atelier…"
                className="max-h-28 min-h-[40px] flex-1 resize-none bg-transparent py-2 text-sm outline-none placeholder:text-muted/70"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  className="mb-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-fg"
                  aria-label="Stop"
                >
                  <Minus className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="mb-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-[#1c1915] disabled:opacity-40"
                  aria-label="Send"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              )}
            </div>
            {siteKey ? <div ref={turnstileRef} /> : null}
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="pointer-events-auto group flex items-center gap-3 rounded-full border border-line bg-bg-elev py-2 pr-5 pl-2 shadow-[var(--shadow)] transition-colors hover:border-gold"
          aria-label="Open the RimansTech atelier assistant"
        >
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-gold/50">
            <Image
              src="/images/brand-mark.png"
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
            <Sparkles className="relative h-4 w-4 text-gold opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block font-serif text-base leading-none">Ask the atelier</span>
            <span className="mt-1 block text-[10px] tracking-[0.2em] uppercase text-muted">
              Assistant
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
