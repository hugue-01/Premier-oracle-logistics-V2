"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq } from "./faq";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion.Root type="multiple" className="border-t border-navy-800">
      {items.map((f, i) => (
        <Accordion.Item key={f.q} value={`q${i}`} className="border-b border-line">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-5 text-left">
              <span className="font-semiwide text-[18px] font-bold leading-snug text-navy-800">{f.q}</span>
              <Plus
                aria-hidden
                className="mt-1 size-5 shrink-0 text-navy-700 transition-transform duration-200 group-data-[state=open]:rotate-45"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[accordion-up_200ms_ease-out] data-[state=open]:animate-[accordion-down_220ms_var(--ease-out-soft)]">
            <p className="max-w-[64ch] pb-6 text-muted">{f.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
