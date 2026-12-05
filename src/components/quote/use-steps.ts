"use client";

import { useEffect, useRef, useState } from "react";

export const STEPS = ["Shipment", "Price", "Send"] as const;
const hashOf = (step: number) => (step === 0 ? "" : `#step-${step + 1}`);

/** Phone steps that also answer the phone's own back button. */
export function useSteps() {
  const [step, setStep] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    // After a reload the form starts at step 1, so drop the old step from the address.
    if (window.location.hash.startsWith("#step-")) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    const onPop = () => {
      moved.current = true;
      setStep(Math.max(0, STEPS.findIndex((_, i) => hashOf(i) === window.location.hash)));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Start each step at the top of the screen, and tell screen readers about it.
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    top.current?.focus({ preventScroll: true });
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    window.history.pushState(null, "", window.location.pathname + window.location.search + hashOf(next));
    setStep(next);
  };

  return { step, goTo, top };
}
