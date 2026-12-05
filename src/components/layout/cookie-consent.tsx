"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const KEY = "po-cookie-consent";
type Choice = "all" | "necessary";

/** Analytics scripts should only load when consent === "all". */
export function getConsent(): Choice | null {
  try {
    return (localStorage.getItem(KEY) as Choice | null) ?? null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!getConsent()) setShow(true);
  }, []);

  const choose = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl animate-[rise-in_300ms_var(--ease-out-soft)] rounded-panel border border-line bg-white p-4 shadow-float sm:bottom-5 sm:flex sm:items-center sm:gap-6 print:hidden"
    >
      <p className="text-sm leading-relaxed text-muted">
        We use essential cookies, and analytics only if you agree.{" "}
        <Link href="/cookies" className="font-medium text-navy-800 underline underline-offset-2">
          Cookie policy
        </Link>
      </p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <Button variant="secondary" size="sm" onClick={() => choose("necessary")}>
          Necessary only
        </Button>
        <Button size="sm" className="bg-navy-800 hover:bg-navy-700" onClick={() => choose("all")}>
          Accept all
        </Button>
      </div>
    </div>
  );
}
