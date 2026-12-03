"use client";

import { useEffect, useState, type ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";

export type RatesTab = { id: string; label: string; content: ReactNode };

/** Tabs synced with the URL hash, so /rates#air opens the air tab and links can be shared. */
export function RatesTabs({ tabs }: { tabs: RatesTab[] }) {
  const [value, setValue] = useState(tabs[0].id);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === hash)) setValue(hash);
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
    <Tabs.Root value={value} onValueChange={change}>
      <Tabs.List
        aria-label="Rate tables"
        className="-mx-4 flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line px-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
      >
        {tabs.map((t) => (
          <Tabs.Trigger
            key={t.id}
            value={t.id}
            className="font-semiwide relative h-12 shrink-0 px-4 text-[15px] font-semibold text-muted transition-colors hover:text-navy-800 data-[state=active]:text-navy-800 after:absolute after:inset-x-4 after:bottom-[-1px] after:h-0.5 after:bg-red-600 after:opacity-0 data-[state=active]:after:opacity-100"
          >
            {t.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((t) => (
        <Tabs.Content key={t.id} value={t.id} className="pt-10 focus-visible:outline-none">
          {t.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
