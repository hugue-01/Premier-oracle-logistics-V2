import { SERVICES } from "@/data/services";
import { site } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  // JSON.stringify output is safe in a script tag once "<" is escaped.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Business details for search engines. Uses the same (placeholder) contact details as the site. */
export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${site.url}/#business`,
        name: site.name,
        alternateName: site.shortName,
        slogan: site.tagline,
        description: `${site.slogan}. Freight forwarding, air and sea logistics, ground transport, warehousing and customs clearing in Rwanda.`,
        url: site.url,
        logo: `${site.url}/brand/icon-512.png`,
        image: `${site.url}/opengraph-image`,
        telephone: site.phone,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.addressParts.street,
          addressRegion: site.addressParts.district,
          addressLocality: site.addressParts.city,
          addressCountry: site.addressParts.country,
        },
        areaServed: ["Rwanda", "East Africa"],
        knowsAbout: ["Freight forwarding", "Customs clearing", "Sea freight", "Air freight", "Road freight", "Warehousing"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Logistics services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: `${site.url}/services/${s.slug}` },
          })),
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({ crumbs }: { crumbs: { href: string; label: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ href: "/", label: "Home" }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: `${site.url}${c.href === "/" ? "" : c.href}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }}
    />
  );
}
