"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { mainNav, site, whatsappLink } from "@/lib/site";

const LINKS = [{ href: "/track", label: "Track a shipment" }, ...mainNav];
const quickLink = "flex min-h-12 items-center justify-center gap-2 font-bold text-navy-800";

/** Full-screen menu on phones and tablets. */
export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  // Already on the price page, a normal link would change nothing: load it fresh instead.
  const startNewPrice = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname !== "/quote") return;
    e.preventDefault();
    window.location.assign("/quote");
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="-mr-2 grid size-12 place-items-center text-[var(--hdr-fg)] lg:hidden" aria-label="Open menu">
        <Menu className="size-[26px]" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white data-[state=open]:animate-[fade-in_160ms] lg:hidden"
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Logo />
            <Dialog.Close className="-mr-2 grid size-12 place-items-center text-navy-800" aria-label="Close menu">
              <X className="size-[26px]" />
            </Dialog.Close>
          </div>
          <nav aria-label="Main" className="px-5 pt-2 sm:px-6">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex min-h-[62px] items-center justify-between text-[24px] font-extrabold tracking-[-0.02em] text-navy-800"
                  >
                    {l.label}
                    <ChevronRight aria-hidden className="size-[22px] text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-5 pb-8 pt-6 sm:px-6">
            <ButtonLink href="/quote" size="lg" className="w-full" onClick={startNewPrice}>
              See my price
            </ButtonLink>
            <div className="mt-3 grid grid-cols-2">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={quickLink}>
                <WhatsAppGlyph className="size-5 text-[#128c4a]" />
                WhatsApp
              </a>
              <a href={site.phoneHref} className={quickLink}>
                <Phone aria-hidden className="size-5" />
                Call
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
