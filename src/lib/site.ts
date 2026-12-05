/**
 * Company-wide settings. Values marked PLACEHOLDER must be replaced with
 * Premier Oracle's real details before launch (see PLAN.md §8).
 */
export const site = {
  name: "Premier Oracle Logistics Ltd.",
  shortName: "Premier Oracle",
  tagline: "Your Cargo. Our Priority.",
  slogan: "Logistics Solutions for a Connected World",
  url: "https://premieroracle.rw", // PLACEHOLDER domain
  phone: "+250 700 000 000", // PLACEHOLDER
  phoneHref: "tel:+250700000000", // PLACEHOLDER
  whatsapp: "250700000000", // PLACEHOLDER (digits only, for wa.me)
  email: "info@premieroracle.rw", // PLACEHOLDER
  address: "Magerwa, Gikondo, Kicukiro, Kigali", // Confirmed by the client (2026-12-04)
  addressParts: { street: "Magerwa, Gikondo", district: "Kicukiro", city: "Kigali", country: "RW" },
  hours: "Mon–Fri 08:00–18:00, Sat 09:00–13:00", // PLACEHOLDER
  socials: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
    x: "#",
  },
} as const;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address}, Rwanda`)}`;

export function whatsappLink(message = "Hello Premier Oracle, I need help with a shipment.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const services = [
  {
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    short: "Global shipping made simple.",
    icon: "Ship",
  },
  {
    slug: "air-sea-logistics",
    title: "Air & Sea Logistics",
    short: "Faster. Safer. Everywhere.",
    icon: "Plane",
  },
  {
    slug: "ground-transport",
    title: "Ground Transport",
    short: "On time, anywhere. Door to door.",
    icon: "Truck",
  },
  {
    slug: "warehousing-distribution",
    title: "Warehousing & Distribution",
    short: "Your goods, well managed.",
    icon: "Warehouse",
  },
  {
    slug: "customs-clearing",
    title: "Customs Clearing",
    short: "Smooth clearance, less hassle.",
    icon: "ClipboardCheck",
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

/** Pages that open on navy: the header starts white on them. */
export const NAVY_HERO_PATHS = ["/", "/services", "/rates", "/corridors", "/contact"];

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/rates", label: "Rates" },
  { href: "/corridors", label: "Routes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
