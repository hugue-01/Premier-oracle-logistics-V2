import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { site, whatsappLink } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="bg-navy-800 py-16 text-white lg:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="text-[2rem] text-white sm:text-h2">Ready to move your cargo?</h2>
          <p className="mt-4 max-w-[34rem] text-lead text-white/75">
            Get a price in a minute, or talk to the team. No account needed.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href="/quote" size="lg">
            Get an instant quote
          </ButtonLink>
          <ButtonLink href={site.phoneHref} size="lg" variant="inverse">
            Call {site.phone}
          </ButtonLink>
        </div>
        <p className="text-[15px] text-white/60 lg:col-span-12">
          Prefer to write?{" "}
          <a href={whatsappLink()} className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            Message us on WhatsApp
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
