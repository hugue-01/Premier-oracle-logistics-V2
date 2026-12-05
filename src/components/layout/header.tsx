"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { PackageSearch } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ButtonLink } from "@/components/ui/button";
import { startNewPrice } from "@/lib/new-price";
import { NAVY_HERO_PATHS, mainNav, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // At the top of the page the bar has no surface and takes the colour of the section under it
  // (the navy hero on the home page, white elsewhere). See .site-header in globals.css.
  const dark = NAVY_HERO_PATHS.includes(pathname);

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

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(navLink, isActive(item.href) && navActive)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <Link href="/track" aria-label="Track a shipment" title="Track a shipment" className={trackLink}>
            <PackageSearch aria-hidden className="size-6" />
          </Link>
          <ButtonLink href="/quote" onClick={(e) => startNewPrice(e, pathname)}>
            Get an instant quote
          </ButtonLink>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}

const navLink =
  "relative inline-flex h-11 items-center whitespace-nowrap px-3.5 text-[16px] font-medium text-[var(--hdr-fg)] after:absolute after:inset-x-3.5 after:-bottom-[14px] after:h-0.5 after:scale-x-0 after:bg-red-600 after:transition-transform after:duration-200 hover:after:scale-x-100";
const navActive = "after:scale-x-100";
const trackLink =
  "grid size-11 place-items-center rounded-full text-[var(--hdr-fg)] transition-colors hover:bg-navy-800/10";
const FADE_PX = 96;
