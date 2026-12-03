"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const messages: Record<string, string> = {
  "/quote": "Hello Premier Oracle, I'd like a quote for a shipment.",
  "/track": "Hello Premier Oracle, I need an update on my shipment. Tracking number: ",
  "/rates": "Hello Premier Oracle, I have a question about your rates and customs fees.",
  "/services/customs-clearing": "Hello Premier Oracle, I need help clearing goods through customs.",
};

export function FloatingContact() {
  const pathname = usePathname();
  const message = messages[pathname] ?? "Hello Premier Oracle, I need help with a shipment.";
  // On /quote phones show a sticky total bar at the bottom; sit above it.
  const lifted = pathname === "/quote";
  return (
    <div
      className={`fixed right-5 z-30 flex flex-col items-end gap-3 print:hidden ${lifted ? "bottom-24 lg:bottom-5" : "bottom-5"}`}
    >
      <a
        href={site.phoneHref}
        aria-label={`Call ${site.phone}`}
        className="grid size-12 place-items-center rounded-full bg-navy-800 text-white shadow-float ring-2 ring-white transition-transform hover:scale-105 sm:hidden"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex h-14 items-center rounded-full bg-whatsapp px-4 text-[#063b1d] shadow-[0_8px_24px_rgb(37_211_102/0.35)]"
      >
        <WhatsAppGlyph className="size-6 shrink-0" />
        {/* Icon only at rest; the label slides out on hover or keyboard focus (pointer devices only). */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-[max-width,opacity,margin] duration-300 ease-[var(--ease-out-soft)] [@media(hover:hover)]:group-hover:ml-2 [@media(hover:hover)]:group-hover:max-w-[10rem] [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[10rem] group-focus-visible:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.47 9.47 0 0 1-4.83-1.32l-.35-.21-3.59.94.96-3.5-.23-.36a9.45 9.45 0 0 1-1.45-5.04c0-5.23 4.26-9.49 9.5-9.49a9.43 9.43 0 0 1 6.71 2.78 9.43 9.43 0 0 1 2.78 6.72c0 5.23-4.26 9.48-9.49 9.48zm8.08-17.56A11.35 11.35 0 0 0 12.04.6C5.74.6.62 5.72.62 12.02c0 2.01.53 3.98 1.53 5.71L.53 23.66l6.05-1.59a11.4 11.4 0 0 0 5.46 1.39h.01c6.29 0 11.41-5.12 11.42-11.42a11.35 11.35 0 0 0-3.35-8.1z" />
    </svg>
  );
}
