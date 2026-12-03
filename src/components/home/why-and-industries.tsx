import Link from "next/link";
import { BrickWall, Car, Flower2, HeartHandshake, ShoppingBag, Wheat } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { Photo } from "@/components/ui/photo";
import { PHOTOS } from "@/data/photos";

// PLACEHOLDER copy describing how Premier Oracle works: confirm with the client before launch.
const reasons = [
  {
    title: "Fees you can check",
    body: "Our clearing fees are the published RWAFFA 2026 tariff. Every line is on our rates page, so the invoice holds no surprises.",
    link: { href: "/rates#customs", label: "See the tariff" },
  },
  {
    title: "One team from port to door",
    body: "The people who book your freight also clear and deliver it, so nothing falls between agents at the border.",
  },
  {
    title: "Both corridors",
    body: "We route through Dar es Salaam or Mombasa depending on your port of loading, your cargo and your deadline.",
    link: { href: "#corridors", label: "Compare the corridors" },
  },
  {
    title: "Answers on WhatsApp",
    body: "Send a photo of a document or a question and get a reply from someone who knows your shipment.",
  },
];

const industries = [
  { icon: Wheat, name: "Food, drink and fertilizer", note: "Category A clearing fees, from 50,000 RWF" },
  { icon: BrickWall, name: "Construction materials", note: "Cement, metals and bitumen at category A fees" },
  { icon: Car, name: "Vehicles and motorcycles", note: "Per-vehicle entries, motorcycles from 12,000 RWF each" },
  { icon: Flower2, name: "Horticulture exports", note: "Air cargo with category A export fees" },
  { icon: ShoppingBag, name: "Retail and general goods", note: "Full and shared containers from Asia and the Gulf" },
  { icon: HeartHandshake, name: "NGO and project cargo", note: "Temporary imports (IM5), abnormal and special cargo" },
];

export function Industries() {
  return (
    <Section tone="mist">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            title="Cargo we move"
            intro="The customs category of your goods sets our clearing fee, so we list them together."
          />
          <Photo photo={PHOTOS.truckCorridor} className="mt-8 aspect-[4/5] w-full max-w-[400px]" sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:self-center">
          {industries.map((i) => (
            <li key={i.name} className="rounded-panel border border-line bg-white p-5">
              <i.icon aria-hidden className="size-5 text-red-600" strokeWidth={1.75} />
              <p className="mt-3 font-semibold text-navy-800">{i.name}</p>
              <p className="mt-1 text-[15px] text-muted">{i.note}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function WhyUs() {
  return (
    <Section>
      <Container>
        <SectionHeading title="Why importers choose us" />
        <dl className="mt-10 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title} className="border-t-2 border-navy-800 py-6">
              <dt className="text-h4 font-semibold text-navy-800">{r.title}</dt>
              <dd className="mt-2 text-muted">
                {r.body}
                {r.link && (
                  <>
                    {" "}
                    <Link href={r.link.href} className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                      {r.link.label}
                    </Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
