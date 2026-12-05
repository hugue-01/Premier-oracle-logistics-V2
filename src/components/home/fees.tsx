import Link from "next/link";
import { Container, Section } from "@/components/ui/layout";
import { PriceList, textLink } from "@/components/ui/lists";
import { KEY_FEES } from "@/data/key-fees";

export function Fees() {
  return (
    <Section tone="mist">
      <Container className="grid gap-x-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-[28px] lg:text-[40px]">Fees you can check</h2>
          <p className="mt-2 text-muted lg:mt-3.5 lg:text-lead">Official RWAFFA 2026 clearing fees, before VAT.</p>
          <Link href="/rates" className={`${textLink} max-lg:hidden`}>
            See all fees
          </Link>
        </div>
        <PriceList rows={KEY_FEES} label="Clearing fees" className="mt-3 lg:mt-0" />
        <Link href="/rates" className={`${textLink} lg:hidden`}>
          See all fees
        </Link>
      </Container>
    </Section>
  );
}
