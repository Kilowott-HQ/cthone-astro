/**
 * Content types. These mirror the Sanity schemas in /studio/schemaTypes
 * so GROQ results and the local seed share one shape.
 *
 * Images are `ImageSource`: either a local path string (seed / fallback)
 * or a Sanity image object (once content lives in Sanity).
 */
export type SanityImage = {
  _type?: 'image';
  asset: { _ref?: string; _id?: string; url?: string };
  alt?: string;
  hotspot?: unknown;
  crop?: unknown;
};
export type ImageSource = string | SanityImage | null | undefined;

export type Link = { label: string; href: string };
export type Stat = { value: string; label: string; accent?: boolean };
export type SpecItem = { label: string; value: string; note?: string; accent?: boolean };
export type SpecColumn = { heading: string; items: SpecItem[] };

export type Sector = 'aerospace' | 'commercial';

export type Bore = { label: string; diameter: string };

export type Project = {
  _id: string;
  _type: 'project';
  title: string;
  slug: string;
  order: number;
  sector: Sector;
  /** e.g. "Flight Safety", "Level 2 Flight Safety" — only when the page names one */
  safetyClass?: string;
  shortTitle: string;
  lead: string;
  summary: string;
  body: string[];
  image?: ImageSource;
  /** Job sheet + stat strip fields. Leave blank when unknown — templates apply fallbacks. */
  part?: string;
  assembly?: string;
  method?: string;
  stockRemoved?: string;
  tolerance?: string;
  microfinish?: string;
  material?: string;
  /** Short material word used in the RFQ sub line: “Send the print for your {material} part…” */
  materialShort?: string;
  hardness?: string;
  truePosition?: string;
  partLength?: string;
  equipment?: string;
  workingFrom?: string;
  bores: Bore[];
  related?: string[];
  featuredOnHome?: boolean;
};

export type Testimonial = {
  _id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  photo?: ImageSource;
  featured?: boolean;
};

export type Material = { _id: string; order: number; symbol?: string; name: string; group: 'metal' | 'other' };
export type Machine = { _id: string; name: string; count: number; orientation: 'horizontal' | 'vertical' };
export type Gage = { _id: string; name: string; range: string; icon: string };
export type Industry = { _id: string; name: string; icon: string; onHome?: boolean; onServices?: boolean };
export type Certification = { _id: string; code: string; issuer: string };
export type Capability = { _id: string; order: number; group: string; name: string; image?: ImageSource; description?: string };
export type ProcessStep = { _id: string; order: number; title: string; text: string };

export type Job = {
  _id: string;
  title: string;
  slug: string;
  tags: string[];
  highlights: string[];
  summary: SpecColumn[];
  duties: string[];
  active: boolean;
};

export type Contact = {
  _id: string;
  role: string;
  name?: string;
  email: string;
  phone?: string;
};

export type Doc = { title: string; meta: string; file?: string };

export type SiteSettings = {
  phone: string;
  email: string;
  address: string;
  mailingAddress: string;
  hours: { days: string; time: string };
  mapsUrl: string;
  socials: { label: 'Facebook' | 'LinkedIn'; href: string }[];
  registration: string;
  nav: Link[];
  capabilitiesNav: { sector: string; links: Link[] }[];
  footerNote: string;
  rfq: {
    heading: string;
    intro: string;
    assurances: string[];
    successHeading: string;
    successText: string;
  };
  documents: Doc[];
};

export type Seo = { title: string; description: string; ogImage?: ImageSource };
