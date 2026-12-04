"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";

export type RatesTab = { id: string; label: string; content: ReactNode };

/**
 * Pill switch synced with the URL hash, so /rates#air opens the air table and scrolls to it,
 * and a picked tab can be shared as a link.
 */
export function RatesTabs({ tabs, label }: { tabs: RatesTab[]; label: string }) {
  const [value, setValue] = useState(tabs[0].id);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (!tabs.some((t) => t.id === hash)) return;
      setValue(hash);
      root.current?.scrollIntoView({ block: "start" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tabs]);

  const change = (v: string) => {
    setValue(v);
    history.replaceState(null, "", `#${v}`);
  };

  return (
    <Tabs.Root ref={root} value={value} onValueChange={change} className="scroll-mt-28">
      <Tabs.List
        aria-label={label}
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-navy-50 p-1 [scrollbar-width:none]"
      >
        {tabs.map((t) => (
          <Tabs.Trigger
            key={t.id}
            value={t.id}
            className="h-10 shrink-0 rounded-full px-4 text-[15px] font-semibold text-navy-800 transition-colors hover:bg-white data-[state=active]:bg-navy-800 data-[state=active]:text-white"
          >
            {t.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((t) => (
        <Tabs.Content key={t.id} value={t.id} className="pt-6 focus-visible:outline-none">
          {t.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
