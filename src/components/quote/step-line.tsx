import { cn } from "@/lib/cn";
import { STEPS } from "./use-steps";

/** The red corridor line as a phone progress bar. Finished steps can be tapped to go back. */
export function StepLine({ step, onSelect }: { step: number; onSelect: (step: number) => void }) {
  return (
    <ol aria-label={`Step ${step + 1} of ${STEPS.length}`} className="flex pt-4 lg:hidden">
      {STEPS.map((name, i) => (
        <li key={name} aria-current={i === step ? "step" : undefined} className="relative flex-1">
          {i < STEPS.length - 1 && (
            <span aria-hidden className={cn("absolute left-1/2 top-[11px] h-0.5 w-full", i < step ? "bg-red-600" : "bg-navy-200")} />
          )}
          <button
            type="button"
            disabled={i >= step}
            onClick={() => onSelect(i)}
            className={cn("relative w-full pb-2 pt-1 text-[14px]", i === step ? "font-bold" : "font-medium", i <= step ? "text-navy-800" : "text-muted")}
          >
            <span
              aria-hidden
              className={cn("mx-auto mb-1.5 block size-4 rounded-full border-2", i <= step ? "border-red-600 bg-red-600" : "border-edge bg-white")}
            />
            {name}
          </button>
        </li>
      ))}
    </ol>
  );
}
