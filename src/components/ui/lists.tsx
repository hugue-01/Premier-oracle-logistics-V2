import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type PriceRow = {
  label: ReactNode;
  value: ReactNode;
  note?: ReactNode;
  /** Long text that may take several lines, unlike a price */
  wrap?: boolean;
};

/** Name on the left, price on the right. Fits a phone without sideways scrolling. */
export function PriceList({ rows, className, label }: { rows: PriceRow[]; className?: string; label?: string }) {
  return (
    <ul aria-label={label} className={className}>
      {rows.map((r, i) => (
        <li key={i} className="flex items-center justify-between gap-4 border-b border-line py-3">
          <span className="min-w-0 font-semibold leading-[1.35] text-navy-800">
            {r.label}
            {r.note && <span className="block text-[14px] font-normal text-muted">{r.note}</span>}
          </span>
          <strong className={cn("text-right text-navy-800", !r.wrap && "shrink-0 whitespace-nowrap")}>{r.value}</strong>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5", className)}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-[1.4]">
          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-red-600" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export type InfoRow = { icon: React.ComponentType<{ className?: string }>; label: string; value: ReactNode };

export function InfoList({ rows, className }: { rows: InfoRow[]; className?: string }) {
  return (
    <dl className={cn("border-t border-navy-800", className)}>
      {rows.map((r) => (
        <div key={r.label} className="flex gap-3.5 border-b border-line py-4">
          <r.icon aria-hidden className="mt-0.5 size-[22px] shrink-0 text-navy-800" />
          <div className="min-w-0">
            <dt className="text-[15px] text-muted">{r.label}</dt>
            <dd className="font-bold text-navy-800 [overflow-wrap:anywhere]">{r.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export const textLink = "inline-flex min-h-12 items-center font-bold text-navy-800 underline underline-offset-4 hover:text-navy-600";
