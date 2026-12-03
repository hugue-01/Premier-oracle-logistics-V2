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
        band
        title="Book a shipment"
        intro={
          <>
            Tell us what to move, from where and when. Not sure of the price yet?{" "}
            <Link href="/quote" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              Get an instant quote
            </Link>{" "}
            first.
          </>
        }
      />
      <Section tone="mist">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <BookingForm today={today} />
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-panel bg-navy-800 p-6 text-white lg:sticky lg:top-28 lg:p-7">
              <h2 className="text-h3 text-white">What happens next</h2>
              <CorridorLine label="Booking steps" stations={steps} numbered vertical onDark className="mt-6" />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
