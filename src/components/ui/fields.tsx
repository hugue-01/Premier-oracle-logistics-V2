"use client";

import { useId, useState, type ReactNode, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

const control =
  "h-[50px] w-full rounded-control border border-edge bg-white px-3.5 text-[16px] font-medium text-ink transition-colors placeholder:font-normal placeholder:text-muted hover:border-navy-600 focus:border-navy-800 focus:outline-2 focus:outline-offset-0 focus:outline-navy-800 aria-[invalid=true]:border-red-600";

export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  error?: string;
  children: (props: { id: string; describedBy?: string; invalid?: boolean }) => ReactNode;
  className?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[15px] font-bold text-navy-800">
        {label}
      </label>
      <div className="mt-1.5">{children({ id, describedBy, invalid: !!error })}</div>
      {hint && (
        <p id={hintId} className="mt-1.5 text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-small font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "h-auto min-h-28 py-3 leading-relaxed", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(control, "appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-navy-700">
        <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  step = 1,
  suffix,
  ...props
}: Omit<ComponentProps<"input">, "value" | "onChange"> & {
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
}) {
  // What is being typed, so the box can be emptied. On leaving, it shows the number that is really used.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={draft ?? value}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = parseFloat(e.target.value);
          onChange(Number.isFinite(n) ? Math.max(Number(min), n) : Number(min));
        }}
        onBlur={() => setDraft(null)}
        className={cn(control, suffix && "pr-14")}
        {...props}
      />
      {suffix && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-small font-semibold text-muted">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function Check({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer gap-3 py-1">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-[18px] shrink-0 accent-navy-800"
      />
      <span>
        <span className="block text-[15px] font-semibold text-navy-800">{label}</span>
        {hint && <span className="block text-small text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/** Two-column grid of big choices, built on native radios. */
export function Choices<T extends string>({
  name,
  legend,
  value,
  options,
  onChange,
  className,
  columns = 2,
}: {
  name: string;
  legend: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  className?: string;
  columns?: 2 | 3;
}) {
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="mb-1.5 text-[15px] font-bold text-navy-800">{legend}</legend>
      <div className={cn("grid gap-2", columns === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {options.map((o) => (
          <label key={o.value} className={cn("relative", columns === 2 && "last:odd:col-span-2")}>
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-control border border-edge bg-white px-2 text-center text-[16px] font-semibold text-navy-800 transition-colors hover:border-navy-800 peer-checked:border-navy-800 peer-checked:bg-navy-800 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-600">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
