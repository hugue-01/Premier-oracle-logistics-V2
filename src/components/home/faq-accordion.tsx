"use client";

import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { textLink } from "@/components/ui/lists";
import type { Faq } from "./faq";

/** `initial` shows only the first few questions, with a button for the rest. */
export function FaqAccordion({ items, initial = items.length }: { items: Faq[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, initial);
  return (
    <>
      <Accordion.Root type="multiple">
        {shown.map((f) => (
          <Accordion.Item key={f.q} value={f.q} className="border-b border-line">
            <Accordion.Header>
              <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-4 py-3 text-left font-bold leading-[1.35] text-navy-800">
                {f.q}
                <Plus aria-hidden className="size-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[accordion-up_200ms_ease-out] data-[state=open]:animate-[accordion-down_220ms_var(--ease-out-soft)]">
              <p className="max-w-[64ch] pb-5 text-muted">{f.a}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      {shown.length < items.length && (
        <button type="button" onClick={() => setAll(true)} className={textLink}>
          All questions
        </button>
      )}
    </>
  );
}
