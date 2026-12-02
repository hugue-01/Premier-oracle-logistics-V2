import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { BookingForm } from "@/components/forms/booking-form";
import { CorridorLine } from "@/components/corridor-line";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a shipment",
  description: "Book trucking, sea or air freight, customs clearing or warehousing with Premier Oracle Logistics in Kigali.",
};

export const dynamic = "force-dynamic"; // `today` must be the request date, not the build date

const steps = [
  { name: "You send the request", detail: "Takes about three minutes." },
  { name: "We call you", detail: "To confirm price, vehicle or carrier, and timing." },
  { name: "We collect", detail: "On the agreed date and time window." },
];

export default function BookPage() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHeader
        title="Book a shipment"
        intro={
          <>
            Tell us what to move, from where and when. Not sure of the price yet?{" "}
            <Link href="/quote" className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
              Get an instant quote
            </Link>{" "}
            first.
          </>
        }
      />
      <Section className="pt-0 lg:pt-0">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingForm today={today} />
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-panel bg-mist p-6 lg:sticky lg:top-28">
              <h2 className="text-h4">What happens next</h2>
              <CorridorLine label="Booking steps" stations={steps} numbered vertical className="mt-6" />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
