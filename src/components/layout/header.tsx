"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, PackageSearch, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { mainNav, services, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // The bar's look is tied to the scroll position itself, not to a timed transition:
  // --p runs from 0 at the very top to 1 after FADE_PX of scroll, frame by frame, at whatever speed the page moves.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / FADE_PX));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // At the top of the page the bar has no surface and takes the colour of the section under it
  // (the navy hero on the home page, white elsewhere). See .site-header in globals.css.
  const dark = pathname === "/";

  return (
    <header ref={ref} data-tone={dark ? "dark" : "light"} className="site-header sticky top-0 z-40">
      <Container className="flex h-[72px] items-center justify-between gap-4 xl:gap-6">
        <Link href="/" aria-label={`${site.name}, home`} className="relative shrink-0 rounded-md">
          {dark ? (
            <>
              <Logo onDark className="opacity-[calc(1-var(--p))]" />
              <Logo className="absolute inset-0 opacity-[var(--p)]" />
            </>
          ) : (
            <Logo />
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <div className="group relative">
            <Link
              href="/services"
              className={cn(navLink, isActive("/services") && navActive)}
              aria-haspopup="true"
            >
              Services
              <ChevronDown className="size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-1 rounded-panel border border-line bg-white p-3 shadow-float">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex gap-3 rounded-md p-3 transition-colors hover:bg-navy-50"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-control bg-navy-100 text-navy-800">
                      <ServiceIcon name={s.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-navy-800">{s.title}</span>
                      <span className="block text-[13px] text-muted">{s.short}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/services"
                  className="flex items-center justify-center rounded-md p-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  See all five services
                </Link>
              </div>
            </div>
          </div>
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className={cn(navLink, isActive(item.href) && navActive)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 lg:flex xl:gap-2">
          {/* Icon only between 1024px and 1280px, where the full row would not fit */}
          <ButtonLink
            href="/track"
            variant="ghost"
            size="sm"
            aria-label="Track a shipment"
            className="px-3 text-[var(--hdr-fg)] hover:bg-current/10 xl:px-4"
          >
            <PackageSearch aria-hidden className="size-4" />
            <span className="hidden xl:inline">Track</span>
          </ButtonLink>
          <ButtonLink href="/quote" size="sm" className="h-11 px-4 xl:px-5">
            Get an instant quote
          </ButtonLink>
        </div>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            className="grid size-11 place-items-center rounded-full text-[var(--hdr-fg)] transition-colors hover:bg-current/10 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-sm data-[state=open]:animate-[fade-in_200ms]" />
            <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(92vw,380px)] flex-col overflow-y-auto bg-white shadow-2xl data-[state=open]:animate-[slide-in_260ms_var(--ease-out-soft)]">
              <div className="flex h-[72px] items-center justify-between border-b border-line px-4">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <Logo />
                <Dialog.Close className="grid size-11 place-items-center rounded-md hover:bg-navy-50" aria-label="Close menu">
                  <X className="size-6 text-navy-800" />
                </Dialog.Close>
              </div>
              <nav aria-label="Mobile" className="flex flex-col p-4">
                <p className="px-3 pb-2 pt-1 text-small font-semibold text-muted">Services</p>
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className={mobileLink}>
                    <ServiceIcon name={s.icon} className="size-5 text-navy-700" />
                    {s.title}
                  </Link>
                ))}
                <div className="my-3 h-px bg-line" />
                <Link href="/track" className={mobileLink}>
                  <PackageSearch className="size-5 text-navy-700" />
                  Track a shipment
                </Link>
                {mainNav.map((item) => (
                  <Link key={item.href} href={item.href} className={mobileLink}>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 border-t border-line p-4">
                <ButtonLink href="/quote" size="lg">
                  Get an instant quote
                </ButtonLink>
                <ButtonLink href={site.phoneHref} variant="secondary">
                  <Phone className="size-4" />
                  Call {site.phone}
                </ButtonLink>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </Container>
    </header>
  );
}

// Labels never wrap; padding and size tighten between 1024px and 1280px so the row always fits.
const navLink =
  "relative inline-flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 text-[14px] font-medium xl:px-3 xl:text-[15px] text-[var(--hdr-fg)] opacity-80 transition-opacity hover:opacity-100 after:absolute after:inset-x-2 after:-bottom-[15px] xl:after:inset-x-3 after:h-0.5 after:scale-x-0 after:bg-red-600 after:transition-transform after:duration-200";
const navActive = "opacity-100 after:scale-x-100";
const FADE_PX = 96;
const mobileLink =
  "flex min-h-12 items-center gap-3 rounded-md px-3 text-base font-medium text-navy-800 hover:bg-navy-50";
