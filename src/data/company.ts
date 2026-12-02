/**
 * Company facts shown on the site. Only VERIFIED facts are published.
 *
 * PLACEHOLDER: metrics, clients and testimonials are empty until Premier Oracle supplies real figures
 * (PLAN.md §8). Sections that depend on them render nothing while these arrays are empty, so the site
 * never shows invented numbers.
 */

export type Metric = { value: string; label: string; context?: string };
export const METRICS: Metric[] = [
  // e.g. { value: "1,200+", label: "Containers cleared", context: "Since 2019" },
];

export type Testimonial = { quote: string; name: string; role: string };
export const TESTIMONIALS: Testimonial[] = [];

export const CLIENT_LOGOS: { name: string; src: string }[] = [];
