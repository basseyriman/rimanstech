"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, services, site } from "@/lib/site";

const intents = [
  { value: "general", label: "A new project" },
  { value: "research", label: "Research collaboration" },
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  ...products.map((p) => ({
    value: p.slug,
    label: `Product — ${p.title}`,
  })),
  { value: "ai-quest-digital", label: "AI Quest — digital edition on computer" },
  { value: "ai-quest-physical", label: "AI Quest — physical Engineer Edition" },
  { value: "ai-quest-london", label: "AI Quest London — 13 November playtest" },
  { value: "young-ai-explorers-book", label: "Young AI Explorers — classroom copies of the book" },
  { value: "young-ai-explorer-schools", label: "Young AI Explorers platform for schools" },
  { value: "partnership", label: "Partnership or press" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const [intent, setIntent] = useState("general");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fromUrl = searchParams.get("intent");
    if (fromUrl) setIntent(fromUrl);
  }, [searchParams]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        `Something did not send. Write to us directly at ${site.email}.`,
      );
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-sm border border-gold/40 bg-bg-elev p-8">
        <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
          Received
        </p>
        <h2 className="font-serif mt-3 text-3xl">The atelier has your note.</h2>
        <p className="mt-4 text-sm leading-7 text-muted">
          Thank you. We read every brief personally and will reply from{" "}
          {site.email}. If your matter is urgent, include a time window in a
          follow-up mail.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-sm border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-gold";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[11px] tracking-[0.18em] uppercase text-muted">
          Name
          <input
            required
            name="name"
            className={`${field} mt-2`}
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="block text-[11px] tracking-[0.18em] uppercase text-muted">
          Email
          <input
            required
            type="email"
            name="email"
            className={`${field} mt-2`}
            placeholder="you@organisation.com"
            autoComplete="email"
          />
        </label>
      </div>
      <label className="block text-[11px] tracking-[0.18em] uppercase text-muted">
        Organisation
        <input
          name="organisation"
          className={`${field} mt-2`}
          placeholder="Company, school, or studio"
        />
      </label>
      <label className="block text-[11px] tracking-[0.18em] uppercase text-muted">
        I am writing about
        <select
          name="intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
          className={`${field} mt-2`}
        >
          {intents.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-[11px] tracking-[0.18em] uppercase text-muted">
        The brief
        <textarea
          required
          name="message"
          rows={6}
          className={`${field} mt-2 resize-y`}
          placeholder="What should exist, for whom, and by when?"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex rounded-full bg-gold px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#1c1915] transition-colors hover:bg-gold-bright disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send to the atelier"}
      </button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </form>
  );
}
