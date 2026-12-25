// ---------------------------------------------------------------------------
// EDIT THIS FILE FIRST.
// `null` means "not confirmed yet". The site shows a marked placeholder for it.
// Replace null with the real value in quotes. Never guess a value.
// Run `npm run check:launch` to list everything that is still missing.
// ---------------------------------------------------------------------------

export type Confirmed = string | null;

export const site = {
  name: "EL-X Marketing",
  tagline: "Your strategic partner in digital growth",
  description:
    "EL-X Marketing brings marketing, branding, technology and business strategy together for startups, SMEs and established businesses.",

  phone: null as Confirmed, // with country code, e.g. "+00 000 000 0000"
  email: null as Confirmed,
  address: null as Confirmed, // full street address. The map appears once this is set.
  openingHours: null as Confirmed, // e.g. "Monday to Friday, 09:00 to 18:00"

  socials: [
    { name: "Instagram", url: null as Confirmed },
    { name: "LinkedIn", url: null as Confirmed },
    { name: "Facebook", url: null as Confirmed },
  ],

  // About page: why the company was founded, in the founder's own words.
  story: null as Confirmed,
  foundedBy: null as Confirmed,
  basedIn: null as Confirmed,
};

// Genuine testimonials only. While this is empty, the homepage section stays hidden.
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];
