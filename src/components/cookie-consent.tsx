"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const CONSENT_KEY = "rimanstech-cookie-consent-v2";
const CONSENT_EVENT = "rimanstech-consent-change";

type ConsentState = "pending" | "unknown" | "accepted" | "declined";

function readConsent(): "unknown" | "accepted" | "declined" {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    return "unknown";
  }
  return "unknown";
}

function notify() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function setConsent(value: "accepted" | "declined") {
  localStorage.setItem(CONSENT_KEY, value);
  notify();
}

export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  notify();
}

export function hasAnalyticsConsent(): boolean {
  return readConsent() === "accepted";
}

export function CookiePreferencesButton() {
  return (
    <button type="button" onClick={() => resetConsent()} className="text-gold hover:text-gold-bright">
      Cookie preferences
    </button>
  );
}

export function CookieConsent() {
  const [consent, setConsentState] = useState<ConsentState>("pending");

  useEffect(() => {
    function sync() {
      setConsentState(readConsent());
    }
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(CONSENT_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(CONSENT_EVENT, sync);
    };
  }, []);

  if (consent !== "unknown") return null;

  return (
    <div
      className={cn(
        "animate-fade-up fixed bottom-4 left-4 z-[90] w-[min(100vw-2rem,22rem)] rounded-sm border border-gold/40 bg-bg-elev p-5 shadow-[var(--shadow)]",
        "md:bottom-6 md:left-6",
      )}
      role="dialog"
      aria-label="Cookie preferences"
      aria-modal="false"
    >
      <p className="text-[10px] tracking-[0.22em] uppercase text-gold">Privacy</p>
      <p className="mt-3 text-sm leading-6 text-muted">
        We keep the site working with essential storage only. Optional analytics
        stay off unless you accept. The atelier assistant keeps the conversation
        in this browser session. See our{" "}
        <Link href="/privacy" className="text-gold underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setConsent("accepted")}
          className="rounded-full bg-gold px-4 py-2 text-[10px] font-medium tracking-[0.16em] uppercase text-[#1c1915] transition-colors hover:bg-gold-bright"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent("declined")}
          className="rounded-full border border-line px-4 py-2 text-[10px] font-medium tracking-[0.16em] uppercase text-muted transition-colors hover:border-gold hover:text-gold"
        >
          Decline analytics
        </button>
      </div>
    </div>
  );
}
