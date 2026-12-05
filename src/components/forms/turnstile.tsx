"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: { sitekey: string; theme?: "light" | "dark" | "auto"; size?: "normal" | "flexible" }) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Cloudflare Turnstile check box. Renders nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
 * The widget adds a hidden "cf-turnstile-response" field to the surrounding form.
 */
export function Turnstile({ className, resetOn }: { className?: string; /** A new value gives a fresh check: each one works once */ resetOn?: unknown }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(() => typeof window !== "undefined" && !!window.turnstile);

  useEffect(() => {
    if (!SITE_KEY || !ready || !ref.current || !window.turnstile) return;
    const id = window.turnstile.render(ref.current, { sitekey: SITE_KEY, theme: "light", size: "flexible" });
    return () => window.turnstile?.remove(id);
  }, [ready, resetOn]);

  if (!SITE_KEY) return null;
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      <div ref={ref} className={className} />
    </>
  );
}
