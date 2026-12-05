/**
 * Company facts shown on the site. Only VERIFIED facts are published.
 *
 * PLACEHOLDER: clients and testimonials are empty until Premier Oracle supplies real figures
 * (PLAN.md §8). Sections that depend on them render nothing while these arrays are empty, so the site
 * never shows invented numbers.
 */

export type Testimonial = { quote: string; name: string; role: string };
export const TESTIMONIALS: Testimonial[] = [];

export const CLIENT_LOGOS: { name: string; src: string }[] = [];

/** Path under /public of a real team photo, e.g. "/photos/team.jpg". The About page hides the photo while this is empty. */
export const TEAM_PHOTO: string = "";
