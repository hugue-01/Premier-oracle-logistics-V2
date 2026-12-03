import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Ledger table: hairline rows, tabular figures, scrolls inside its own box on small screens. */
export function Table({ className, children, caption }: { className?: string; children: ReactNode; caption?: string }) {
  return (
    <div className={cn("-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0", className)}>
      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export function Th({ className, numeric, ...props }: ComponentProps<"th"> & { numeric?: boolean }) {
  return (
    <th
      scope="col"
      className={cn(
        "whitespace-nowrap border-b border-navy-800 pb-3 pr-4 align-bottom text-small font-semibold text-muted last:pr-0",
        numeric && "text-right",
        className,
      )}
      {...props}
    />
  );
}

export function Td({ className, numeric, ...props }: ComponentProps<"td"> & { numeric?: boolean }) {
  return (
    <td
      className={cn(
        "border-b border-line py-4 pr-4 align-top last:pr-0",
        numeric && "tnum whitespace-nowrap text-right font-semibold text-navy-800",
        className,
      )}
      {...props}
    />
  );
}
