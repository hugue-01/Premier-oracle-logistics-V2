"use client";

import { usePathname } from "next/navigation";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { whatsappLink } from "@/lib/site";

const MESSAGES: Record<string, string> = {
  "/track": "Hello Premier Oracle, I need an update on my shipment. Tracking number: ",
  "/rates": "Hello Premier Oracle, I have a question about your rates and customs fees.",
  "/services/customs-clearing": "Hello Premier Oracle, I need help clearing goods through customs.",
};

/** These pages already have their own WhatsApp button, and the round one would cover their forms. */
const HIDDEN_ON = ["/quote", "/contact"];

export function FloatingContact() {
  const pathname = usePathname();
  if (HIDDEN_ON.includes(pathname)) return null;
  return (
    <a
      href={whatsappLink(MESSAGES[pathname])}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-[#063b1d] shadow-[0_8px_24px_rgb(37_211_102/0.35)] transition-[filter] hover:brightness-95 print:hidden"
    >
      <WhatsAppGlyph className="size-7" />
    </a>
  );
}
