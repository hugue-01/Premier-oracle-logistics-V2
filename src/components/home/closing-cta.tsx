import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { site, whatsappLink } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="bg-navy-800 py-14 text-white lg:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-display text-lead text-red-400">Your Cargo. Our Priority.</p>
          <h2 className="mt-2 text-[1.75rem] text-white sm:text-h2">Ready to move your next shipment into Rwanda?</h2>
          <p className="mt-3 text-[15px] text-white/70">
            Get a price in a minute, call {site.phone}, or message us. No account needed.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href="/quote" size="lg">
            Get an instant quote
          </ButtonLink>
          <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp">
            <MessageCircle aria-hidden className="size-5" />
            WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
