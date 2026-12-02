"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow duration-200",
        scrolled ? "border-line shadow-[0_4px_20px_rgb(11_37_98/0.06)]" : "border-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, home`} className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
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

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="/track" variant="ghost" size="sm">
            <PackageSearch className="size-4" />
            Track
          </ButtonLink>
          <ButtonLink href="/quote" size="sm" className="h-11 px-5">
            Get an instant quote
          </ButtonLink>
        </div>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            className="grid size-11 place-items-center rounded-md text-navy-800 hover:bg-navy-50 lg:hidden"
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

const navLink =
  "relative inline-flex h-10 items-center gap-1 rounded-md px-3 text-[15px] font-medium text-ink/75 transition-colors hover:text-navy-800 after:absolute after:inset-x-3 after:-bottom-[15px] after:h-0.5 after:scale-x-0 after:bg-red-600 after:transition-transform after:duration-200";
const navActive = "text-navy-800 after:scale-x-100";
const mobileLink =
  "flex min-h-12 items-center gap-3 rounded-md px-3 text-base font-medium text-navy-800 hover:bg-navy-50";
