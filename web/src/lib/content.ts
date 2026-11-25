/**
 * Single content API for every page.
 * Sanity configured → GROQ. Not configured → local seed (same shapes).
 */
import { client, sanityEnabled } from './sanity';
import * as seed from '../data/seed';
import type {
  Capability, Certification, Contact, Gage, Industry, Job, Machine, Material,
  ProcessStep, Project, SiteSettings, Testimonial,
} from './types';
import type { Pages } from '../data/seed';

async function q<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  if (!client) throw new Error('Sanity client not configured');
  return client.fetch<T>(query, params);
}

/* ---------- GROQ projections ---------- */
const projectFields = `
  _id, _type, title, "slug": slug.current, order, sector, safetyClass, shortTitle,
  lead, summary, "body": body[]{ "t": pt::text(@) }.t, image{..., "alt": coalesce(alt, ^.shortTitle)},
  part, assembly, method, stockRemoved, tolerance, microfinish, material, materialShort,
  hardness, truePosition, partLength, equipment, workingFrom,
  "bores": coalesce(bores[]{label, diameter}, []),
  "related": related[]->slug.current, featuredOnHome
`;

/* ---------- Settings ---------- */
export async function getSettings(): Promise<SiteSettings> {
  const settings = sanityEnabled
    ? await q<SiteSettings>(`*[_id == "siteSettings"][0]{..., "documents": documents[]{title, meta, "file": file.asset->url}}`)
    : seed.siteSettings;
  const projects = await getProjects();
  return {
    ...settings,
    capabilitiesNav: (['aerospace', 'commercial'] as const).map((sector) => ({
      sector: sector === 'aerospace' ? 'Aerospace' : 'Commercial',
      links: projects.filter((p) => p.sector === sector).map((p) => ({ label: p.shortTitle, href: `/services/${p.slug}` })),
    })),
  };
}

/* ---------- Projects ---------- */
let projectCache: Promise<Project[]> | undefined;
export function getProjects(): Promise<Project[]> {
  projectCache ??= sanityEnabled
    ? q<Project[]>(`*[_type == "project"] | order(order asc){${projectFields}}`)
    : Promise.resolve([...seed.projects].sort((a, b) => a.order - b.order));
  return projectCache;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getHomeProjects(): Promise<Project[]> {
  const all = await getProjects();
  const order = sanityEnabled
    ? await q<string[]>(`*[_id == "page-home"][0].work.projects[]->slug.current`)
    : seed.homeProjectOrder;
  return (order ?? []).map((s) => all.find((p) => p.slug === s)).filter((p): p is Project => Boolean(p));
}

/* ---------- Collections ---------- */
const coll = <T>(type: string, fallback: T[], order = 'order asc') => (): Promise<T[]> =>
  sanityEnabled ? q<T[]>(`*[_type == "${type}"] | order(${order})`) : Promise.resolve(fallback);

export const getTestimonials = coll<Testimonial>('testimonial', seed.testimonials, 'featured desc, order asc');
export const getMaterials = coll<Material>('material', seed.materials);
export const getMachines = coll<Machine>('machine', seed.machines);
export const getGages = coll<Gage>('gage', seed.gages);
export const getIndustries = coll<Industry>('industry', seed.industries);
export const getCertifications = coll<Certification>('certification', seed.certifications);
export const getCapabilities = coll<Capability>('capability', seed.capabilities);
export const getProcessSteps = coll<ProcessStep>('processStep', seed.processSteps);
export const getContacts = coll<Contact>('contact', seed.contacts);

export async function getJobs(): Promise<Job[]> {
  return sanityEnabled
    ? q<Job[]>(`*[_type == "job" && active == true] | order(order asc){..., "slug": slug.current}`)
    : seed.jobs.filter((j) => j.active);
}

/* ---------- Page singletons ---------- */
export async function getPage<K extends keyof Pages>(key: K): Promise<Pages[K]> {
  if (!sanityEnabled) return seed.pages[key];
  return q<Pages[K]>(`*[_id == $id][0]`, { id: `page-${key}` });
}
