/**
 * Seed content — taken from the Figma redesign and the live Webflow site.
 *
 * Used two ways:
 *  1. As the site's content source until a Sanity project is connected
 *     (see src/lib/sanity.ts — no PUBLIC_SANITY_PROJECT_ID → seed is used).
 *  2. Exported to /seed/content.ndjson (npm run seed:export) and imported
 *     into Sanity with `npm run import-seed -w studio`.
 *
 * Items marked TODO(content) need client confirmation before launch.
 */
import type {
  Capability, Certification, Contact, Gage, Industry, Job, Machine, Material,
  ProcessStep, Project, SiteSettings, Testimonial,
} from '../lib/types';

/* ------------------------------------------------------------------ */
/* Site settings                                                       */
/* ------------------------------------------------------------------ */
export const siteSettings: SiteSettings = {
  phone: '860.747.3884',
  email: 'info@cthone.com',
  address: '9 Grace Avenue, Plainville, CT 06062',
  mailingAddress: 'P.O. Box 254, Urbana, OH 43078',
  hours: { days: 'Monday – Friday', time: '7:00 a.m. – 5:00 p.m.' },
  mapsUrl: 'https://maps.google.com/?q=9+Grace+Avenue+Plainville+CT+06062',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/cthoneinc' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ct-hone-inc/' },
  ],
  registration: 'ISO Standard AS9003:2012',
  nav: [
    { label: 'Services', href: '/honing-services' },
    { label: 'Capabilities', href: '/honing-services#capabilities' },
    { label: 'About us', href: '/about' },
    { label: 'Contact us', href: '/contact' },
    { label: 'Careers', href: '/career' },
  ],
  capabilitiesNav: [], // built from projects at runtime
  footerNote: 'AS9003:2012 registered · Powered by Kilowott',
  rfq: {
    heading: 'Request a quote',
    intro:
      "Send us your print and we'll quote it. Single prototypes to full production runs - tell us the part and we'll get back to you fast.",
    assurances: [
      'Same / next-day response from a real person on our team.',
      'No minimum. We quote one-off prototypes and production volume alike.',
    ],
    successHeading: 'We have your part.',
    successText:
      'Expect a quote the same or next business day. A copy of your request is on its way to your inbox.',
  },
  documents: [
    { title: 'Certificate of Registration AS9003', meta: '04 OCT 2026 → 03 OCT 2029', file: '/docs/as9003-certificate.pdf' },
    { title: 'Business Credit Application', meta: 'Available on request', file: '/docs/credit-application.pdf' },
  ],
};

/* ------------------------------------------------------------------ */
/* Projects (12 × /services/{part}-for-{sector})                       */
/* ------------------------------------------------------------------ */
const opSheet = 'Customer operation sheet + 2D CAD';

export const projects: Project[] = [
  {
    _id: 'project-aluminum-assembly', _type: 'project', order: 1,
    title: 'Aluminum Assembly for Aerospace', shortTitle: 'Aluminum Assembly',
    slug: 'aluminum-assembly-for-aerospace', sector: 'aerospace', safetyClass: 'Flight Safety',
    lead: 'Four bores vertically honed in an aluminum swash plate, held to +.0007″.',
    summary: 'Vertical honing of four different-size bores in an aluminum swash plate for a Flight Safety assembly.',
    body: [
      "At CT Hone, Inc. one of our specialities is providing honing services for the aerospace industry. One of our clients approached us to vertical hone an aluminium swash plate, a component of a Flight Safety assembly.",
      "We honed four holes, each of a different size, (.6300”, .6925”, .7550”, 1.0050”) all meeting extremely tight tolerances of +.0007”. We also removed .003”/.004” of stock, as specified in the customer-supplied operation sheet and 2D CAD drawing, to give the holes a material microfinish of 63.",
    ],
    image: '/img/projects/aluminum-assembly.jpg',
    part: 'Swash plate', assembly: 'Flight Safety assembly', method: 'Vertical honing',
    stockRemoved: '.003–.004″', tolerance: '+.0007″', microfinish: '63 µin',
    material: 'Aluminum', materialShort: 'aluminum', workingFrom: opSheet,
    bores: [
      { label: 'Bore A', diameter: '.6300″' }, { label: 'Bore B', diameter: '.6925″' },
      { label: 'Bore C', diameter: '.7550″' }, { label: 'Bore D', diameter: '1.0050″' },
    ],
    related: ['steel-pitchlink-for-aerospace', 'titanium-link-assembly-for-aerospace', 'support-assembly-for-aerospace'],
    featuredOnHome: true,
  },
  {
    _id: 'project-steel-vertical-hinge', _type: 'project', order: 2,
    title: 'Steel Vertical Hinge for Aerospace', shortTitle: 'Steel Vertical Hinge',
    slug: 'steel-vertical-hinge-for-aerospace', sector: 'aerospace', safetyClass: 'Level 2 Flight Safety',
    lead: 'Three bores vertically honed in a 4340 steel hinge, held to +.0005″ with two finishes.',
    summary: 'Three different-size bores vertically honed in a 4340 steel hinge on a Level 2 Flight Safety part.',
    body: [
      "An aerospace client required multiple I.D holes on a hinge, made of 4340 steel with a Rockwell hardness of 39–43. For this Level 2 Flight Safety part, we used our Sunnen honing machines & tooling to vertically hone three different-size holes (.7184”, .9997”, 5.2497”).",
      "The customer also required a material microfinish of 16 and 63, meeting tolerances of +.0005”.",
    ],
    image: '/img/projects/steel-vertical-hinge.jpg',
    part: 'Vertical hinge', assembly: 'Level 2 Flight Safety part', method: 'Vertical honing',
    tolerance: '+.0005″', microfinish: '16 / 63 µin', material: '4340 steel', materialShort: 'steel',
    hardness: 'HRC 39–43', equipment: 'Sunnen',
    bores: [
      { label: 'Bore A', diameter: '.7184″' }, { label: 'Bore B', diameter: '.9997″' },
      { label: 'Bore C', diameter: '5.2497″' },
    ],
    related: ['steel-pitchlink-for-aerospace', 'long-steel-tube-for-commercial', 'plunger-housing-sleeve-set-for-aerospace'],
  },
  {
    _id: 'project-titanium-link-assembly', _type: 'project', order: 3,
    title: 'Titanium Link Assembly for Aerospace', shortTitle: 'Titanium Link Assembly',
    slug: 'titanium-link-assembly-for-aerospace', sector: 'aerospace', safetyClass: 'Flight Safety',
    lead: 'Four bores vertically honed in a titanium link assembly, held to +.0005″.',
    summary: 'CT Hone, Inc. used its Sunnen honing machines & tooling to vertically hone multiple I.D. holes on a link assembly.',
    body: [
      "CT Hone, Inc. used its Sunnen honing machines & tooling to vertically hone multiple I.D. holes on a link assembly. The Flight Safety, titanium component, features 4 different-size holes (1.0618”, 1.2619”, 1.3749”, 2.6885”) and met tight tolerances of +.0005”.",
      "We achieved a microfinish of 63 and worked from a customer-supplied operation sheet and 2D CAD drawing.",
    ],
    image: '/img/projects/titanium-link-assembly.jpg',
    part: 'Link assembly', assembly: 'Flight Safety part', method: 'Vertical honing',
    tolerance: '+.0005″', microfinish: '63 µin', material: 'Titanium', materialShort: 'titanium',
    equipment: 'Sunnen', workingFrom: opSheet,
    bores: [
      { label: 'Bore A', diameter: '1.0618″' }, { label: 'Bore B', diameter: '1.2619″' },
      { label: 'Bore C', diameter: '1.3749″' }, { label: 'Bore D', diameter: '2.6885″' },
    ],
    related: ['mount-for-aerospace', 'bracket-for-aerospace', 'long-steel-tube-for-commercial'],
  },
  {
    // TODO(content): live page copy describes a bellcrank, not a shock strut. Needs real job data from the client.
    _id: 'project-steel-piston-shock-strut', _type: 'project', order: 4,
    title: 'Steel Piston Shock Strut for Aerospace', shortTitle: 'Steel Piston Shock Strut',
    slug: 'steel-piston-shock-strut-for-aerospace', sector: 'aerospace',
    lead: 'I.D. honing of a steel piston shock strut for an aerospace customer.',
    summary: 'I.D. honing of a steel piston shock strut for an aerospace customer.',
    body: [
      'CT Hone, Inc. I.D. honed a steel piston shock strut for an aerospace customer using Sunnen honing machines and tooling.',
    ],
    image: '/img/projects/steel-piston-shock-strut.jpg',
    part: 'Piston shock strut', method: 'I.D. honing', material: 'Steel', materialShort: 'steel', equipment: 'Sunnen',
    bores: [],
    related: ['mount-for-aerospace', 'aluminum-bellcrank-for-aerospace', 'plunger-housing-sleeve-set-for-aerospace'],
    featuredOnHome: true,
  },
  {
    _id: 'project-support-assembly', _type: 'project', order: 5,
    title: 'Support Assembly for Aerospace', shortTitle: 'Support Assembly',
    slug: 'support-assembly-for-aerospace', sector: 'aerospace',
    lead: 'One .375″ bore honed through an 18″ aluminum support assembly, held to ± .0005″.',
    summary: 'At CT Hone, Inc. we are capable of honing intricate parts, requiring innovative thinking, to reach challenging areas.',
    body: [
      "At CT Hone, Inc. we are capable of honing intricate parts, requiring innovative thinking, to reach challenging areas. In the project highlighted here, we provided I.D. honing of a support assembly used by a customer in the aerospace industry. The assembly is constructed of aluminium and measures 18” in length with an inside diameter of .375”.",
      "We were required to remove between .003 / .004” of material while holding tolerances as tight as +/- .0005”, and providing a material microfinish of 30. Specialized procedures were set up to process these unique parts efficiently and consistently, so our operators were able to process them very quickly. A Federal Air Gage was used to verify conformance to all customer specifications.",
      "We were chosen for this project as a result of our reputation for successfully completing out of the box projects with a high degree of precision. This is an excellent example of the challenges our customers trust us to overcome, in order to provide precision parts used in a variety of advanced manufacturing applications.",
    ],
    image: '/img/projects/support-assembly.jpg',
    part: 'Support assembly', method: 'I.D. honing', stockRemoved: '.003–.004″',
    tolerance: '± .0005″', microfinish: '30 µin', material: 'Aluminum', materialShort: 'aluminum',
    partLength: '18″', equipment: 'Federal Air Gage',
    bores: [{ label: 'Bore A', diameter: '.375″' }],
    related: ['aluminum-bellcrank-for-aerospace', 'titanium-link-assembly-for-aerospace', 'long-steel-sleeve-for-commercial'],
    featuredOnHome: true,
  },
  {
    _id: 'project-steel-pitchlink', _type: 'project', order: 6,
    title: 'Steel Pitchlink for Aerospace', shortTitle: 'Steel Pitchlink',
    slug: 'steel-pitchlink-for-aerospace', sector: 'aerospace',
    lead: 'Two bores honed in a VAR 4340 steel pitchlink, held to ± .0005″.',
    summary: 'An aerospace industry client approached CT Hone, Inc. to I.D. hone 2 holes in a steel Pitchlink.',
    body: [
      "An aerospace industry client approached CT Hone, Inc. to I.D. hone 2 holes in a steel Pitchlink. The VAR 4340 steel Pitchlink was 15.750” long, with 2 holes having an I.D. of .81355” and 1.56355”.",
      "We were able to hold tolerances as tight as +/- .0005” throughout the entire process, and achieve a microfinish of 63.",
    ],
    image: '/img/projects/steel-pitchlink.jpg',
    part: 'Pitchlink', method: 'I.D. honing', tolerance: '± .0005″', microfinish: '63 µin',
    material: 'VAR 4340 steel', materialShort: 'steel',
    partLength: '15.750″', // TODO(content): live page reads “15,750″” — confirm
    bores: [{ label: 'Bore A', diameter: '.81355″' }, { label: 'Bore B', diameter: '1.56355″' }],
    related: ['steel-vertical-hinge-for-aerospace', 'aluminum-bellcrank-for-aerospace', 'aluminum-assembly-for-aerospace'],
  },
  {
    _id: 'project-bracket', _type: 'project', order: 7,
    title: 'Bracket for Aerospace', shortTitle: 'Bracket',
    slug: 'bracket-for-aerospace', sector: 'aerospace',
    lead: 'A .7750″ bore honed in a steel and titanium bracket to a 63 microfinish.',
    summary: 'A .7750″ hole I.D. honed in a steel and titanium bracket for an aerospace company.',
    body: [
      "CT Hone, Inc. was approached by an aerospace company to I.D. hone a .7750” hole in an 11.540” long, steel and titanium Bracket.",
      "We used Sunnen honing machines & tooling and throughout the process, we held a microfinish of 63.",
    ],
    image: '/img/projects/bracket.jpg',
    part: 'Bracket', method: 'I.D. honing', microfinish: '63 µin',
    material: 'Steel and titanium', materialShort: 'steel or titanium',
    partLength: '11.540″', equipment: 'Sunnen',
    bores: [{ label: 'Bore A', diameter: '.7750″' }],
    related: ['long-steel-sleeve-for-commercial', 'plunger-housing-sleeve-set-for-aerospace', 'mount-for-aerospace'],
    featuredOnHome: true,
  },
  {
    // Data moved here from the shock-strut page per the Figma field-spec note.
    _id: 'project-aluminum-bellcrank', _type: 'project', order: 8,
    title: 'Aluminum Bellcrank for Aerospace', shortTitle: 'Aluminum Bellcrank',
    slug: 'aluminum-bellcrank-for-aerospace', sector: 'aerospace',
    lead: 'Three bores honed in an AMS 4201 aluminum bellcrank, held to ± .0001″.',
    summary: 'Several holes honed in an AMS 4201 aluminum bellcrank on Sunnen machines and tooling.',
    body: [
      "An aerospace customer approached CT Hone, Inc. to I.D. hone an AMS 4201 aluminum Bellcrank. To hone the .900\" thick, 5.975\" long and 3.951\" wide Bellcrank we used Sunnen honing machines & tooling. While honing several holes in the Bellcrank, we achieved a tolerance of ± .0001\" and true position of .007\". The I.D. of the final holes measured .8122\", .7770\" and .6872\", with a microfinish of 32.",
      "For more information about this project or our other I.D. honing services, please contact CT Hone, Inc.",
    ],
    image: '/img/projects/aluminum-bellcrank.jpg',
    part: 'Bellcrank', method: 'I.D. honing', tolerance: '± .0001″', microfinish: '32 µin',
    material: 'AMS 4201 aluminum', materialShort: 'aluminum', truePosition: '.007″',
    partLength: '5.975″', equipment: 'Sunnen',
    bores: [
      { label: 'Bore A', diameter: '.8122″' }, { label: 'Bore B', diameter: '.7770″' },
      { label: 'Bore C', diameter: '.6872″' },
    ],
    related: ['support-assembly-for-aerospace', 'plunger-housing-sleeve-set-for-aerospace', 'steel-vertical-hinge-for-aerospace'],
    featuredOnHome: true,
  },
  {
    _id: 'project-mount', _type: 'project', order: 9,
    title: 'Mount for Aerospace', shortTitle: 'Mount',
    slug: 'mount-for-aerospace', sector: 'aerospace',
    lead: 'A 1.19110″ bore honed in a titanium mount, held to ± .0005″ and .006″ true position.',
    summary: 'I.D. honing of a titanium mount to a true position target and a 16 microfinish.',
    body: [
      "A client from the aerospace industry came to CT Hone, Inc. to I.D. hone a titanium Mount. Using Sunnen Honing machines & tooling, we held +/- 0.0005” tolerances, including a true position of 0.006” and a microfinish of 16. I.D. of honed hole: 1.19110”.",
    ],
    image: '/img/projects/mount.jpg',
    part: 'Mount', method: 'I.D. honing', tolerance: '± .0005″', microfinish: '16 µin',
    material: 'Titanium', materialShort: 'titanium', truePosition: '.006″', equipment: 'Sunnen',
    bores: [{ label: 'Bore A', diameter: '1.19110″' }],
    related: ['support-assembly-for-aerospace', 'titanium-link-assembly-for-aerospace', 'long-steel-tube-for-commercial'],
  },
  {
    _id: 'project-plunger-housing-sleeve-set', _type: 'project', order: 10,
    title: 'Plunger Housing & Sleeve Set for Aerospace', shortTitle: 'Plunger Housing & Sleeve Set',
    slug: 'plunger-housing-sleeve-set-for-aerospace', sector: 'aerospace',
    lead: 'A 440C plunger and sleeve set honed to ± .0001″ with an 8 microfinish.',
    summary: 'A 440C stainless plunger and sleeve set I.D. honed to an 8 microfinish.',
    body: [
      "A customer from the aerospace industry approached CT Hone, Inc. to I.D. hone a Plunger & Sleeve set, made of 440C stainless steel, with a Rockwell hardness of 56–60. We used Sunnen honing machines & tooling to hone the Plunger & Sleeve to a tolerance as tight as +/- .0001”.",
      "The Plunger’s honed hole was .505” long and had an inside diameter of .2509”. The 2.610” long Sleeve’s honed bore measured 1.835” long, with an inside diameter of .8512”. For the Plunger & Sleeve set, we achieved a microfinish of 8.",
    ],
    image: '/img/projects/plunger-housing-sleeve-set.jpg',
    part: 'Plunger housing & sleeve', assembly: 'Two-part set', method: 'I.D. honing',
    tolerance: '± .0001″', // TODO(content): live page reads “+/- 0001” — decimal assumed
    microfinish: '8 µin', material: '440C stainless', materialShort: 'stainless',
    hardness: 'HRC 56–60', equipment: 'Sunnen',
    bores: [{ label: 'Plunger', diameter: '.2509″' }, { label: 'Sleeve', diameter: '.8512″' }],
    related: ['bracket-for-aerospace', 'aluminum-assembly-for-aerospace', 'titanium-link-assembly-for-aerospace'],
    featuredOnHome: true,
  },
  {
    _id: 'project-long-steel-sleeve', _type: 'project', order: 11,
    title: 'Long Steel Sleeve for Commercial', shortTitle: 'Long Steel Sleeve',
    slug: 'long-steel-sleeve-for-commercial', sector: 'commercial',
    lead: 'A 147″ 4130 steel sleeve horizontally honed to 2.750″, held to ± .001″.',
    summary: 'A 147″ long 4130 steel sleeve horizontally honed on long-bed equipment.',
    body: [
      "CT Hone, Inc. horizontally honed this 4130 steel sleeve, measuring 147” in length, with an O.D. of 3.500”. The finished I.D. was 2.750” with 0.025” / .030” of stock removed, and had a material microfinish of 63.",
      "Utilizing our long / horizontal honing equipment, as well as Sunnen tooling, we easily met the required tolerances of +/- .001”. We relied on the customer-supplied operation sheet and 2D CAD drawing to ensure the sleeve met customer specifications.",
    ],
    image: '/img/projects/long-steel-sleeve.jpg',
    part: 'Sleeve', method: 'Horizontal honing', stockRemoved: '.025–.030″',
    tolerance: '± .001″', microfinish: '63 µin', material: '4130 steel', materialShort: 'steel',
    partLength: '147″', equipment: 'Long-bed horizontal', workingFrom: opSheet,
    bores: [{ label: 'Bore A', diameter: '2.750″' }],
    related: ['long-steel-tube-for-commercial', 'titanium-link-assembly-for-aerospace', 'aluminum-bellcrank-for-aerospace'],
    featuredOnHome: true,
  },
  {
    _id: 'project-long-steel-tube', _type: 'project', order: 12,
    title: 'Long Steel Tube for Commercial', shortTitle: 'Long Steel Tube',
    slug: 'long-steel-tube-for-commercial', sector: 'commercial',
    lead: 'An 18″ bore honed through a 70″ steel tube, held to ± .002″.',
    summary: 'A large steel tube custom horizontally honed on our long-bed machine.',
    body: [
      "A customer approached CT Hone, Inc. with a project requiring custom horizontal honing of a large steel tube. The tube measured 70″ long, with a 19.5″ diameter. Using our custom-long/horizontal honing machine & Sunnen tooling, we honed the part to a finished I.D. of 18″ with a material microfinish of 32. We removed .010″ stock and, as specified in the customer-supplied operation sheet and 2D CAD drawing, met tolerances of ± .002″.",
      "For more information about this project or our other I.D. honing services, please contact CT Hone, Inc.",
    ],
    image: '/img/projects/long-steel-tube.jpg',
    part: 'Tube', method: 'Horizontal honing', stockRemoved: '.010″',
    tolerance: '± .002″', microfinish: '32 µin', material: 'Steel', materialShort: 'steel',
    partLength: '70″', equipment: 'Custom long-bed', workingFrom: opSheet,
    bores: [{ label: 'Bore A', diameter: '18″' }],
    related: ['support-assembly-for-aerospace', 'mount-for-aerospace', 'aluminum-bellcrank-for-aerospace'],
    featuredOnHome: true,
  },
];

/* Home "Capable for all your needs" order, as designed */
export const homeProjectOrder = [
  'aluminum-assembly-for-aerospace', 'long-steel-tube-for-commercial',
  'support-assembly-for-aerospace', 'aluminum-bellcrank-for-aerospace',
  'long-steel-sleeve-for-commercial', 'steel-piston-shock-strut-for-aerospace',
  'bracket-for-aerospace', 'plunger-housing-sleeve-set-for-aerospace',
];

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */
// TODO(content): names below are design placeholders — replace with real, approved customer quotes.
export const testimonials: Testimonial[] = [
  { _id: 't1', featured: true, quote: 'Precision ID honing, a legacy of excellence, a work of art.', name: 'John Harry Lawrence', role: 'CEO & President', company: 'Aerospace Inc.', photo: '/img/testimonial-featured.jpg' },
  { _id: 't2', quote: 'Quoted same day, parts back ahead of schedule, and every bore was dead-on spec. They handle our rush work without missing a tolerance.', name: '', role: 'Quality Manager', company: 'Aerospace component supplier' },
  { _id: 't3', quote: 'We send CT Hone the jobs other shops won’t touch — exotics, deep bores, single prototypes. The finish is consistently excellent.', name: '', role: 'Buyer', company: 'Precision machine shop' },
  { _id: 't4', quote: 'Fifty years of know-how shows. Straight forward to work with, fair pricing, and the AS9003 paperwork is always in order.', name: '', role: 'Operations Lead', company: 'Defense / energy manufacturer' },
];

const metals: [string | undefined, string][] = [
  ['Al', 'Aluminum'], ['Be', 'Beryllium'], ['CuZn', 'Brass'], ['CuSn', 'Bronze Alloys'], ['WC', 'Carbide'],
  ['CS', 'Carbon Steel'], ['CI', 'Cast Iron'], ['Co', 'Cobalt'], ['Cu', 'Copper'], ['Mg', 'Magnesium'],
  ['Mo', 'Molybdenum'], ['Ni', 'Nickel'], ['SS', 'Stainless Steel'], ['Ti', 'Titanium'], ['W', 'Tungsten'],
  ['Zr', 'Zircaloy'], [undefined, 'Hardened Steel'], [undefined, 'Hastelloy'], [undefined, 'Alloy Steels'],
  [undefined, 'Monel'], [undefined, 'Inconel'],
];
const others: [string | undefined, string][] = [
  ['Cr', 'Chrome Plating'], ['C', 'Graphite'], ['PTFE', 'Polytetrafluoroethylene'], [undefined, 'Ceramic'],
  [undefined, 'Fibers'], [undefined, 'Plasma Coatings'], [undefined, 'Plastics'],
];
export const materials: Material[] = [
  ...metals.map(([symbol, name], i) => ({ _id: `mat-${i + 1}`, order: i + 1, symbol, name, group: 'metal' as const })),
  ...others.map(([symbol, name], i) => ({ _id: `mat-${metals.length + i + 1}`, order: metals.length + i + 1, symbol, name, group: 'other' as const })),
];

export const machines: Machine[] = [
  { _id: 'm1', name: 'Sunnen 1804/1805', count: 6, orientation: 'horizontal' },
  { _id: 'm2', name: 'Sunnen ML-3500', count: 1, orientation: 'horizontal' },
  { _id: 'm3', name: 'Sunnen HTA-4100', count: 1, orientation: 'horizontal' },
  { _id: 'm4', name: 'Sunnen HTE-1600WE', count: 1, orientation: 'horizontal' },
  { _id: 'm5', name: 'Custom long-bed', count: 1, orientation: 'horizontal' },
  { _id: 'm6', name: 'Sunnen CK-21', count: 1, orientation: 'vertical' },
  { _id: 'm7', name: 'Sunnen CV-616', count: 1, orientation: 'vertical' },
  { _id: 'm8', name: 'Sunnen SV-15', count: 1, orientation: 'vertical' },
];

export const gages: Gage[] = [
  { _id: 'g1', name: 'Bendix Profilometer', range: '.140″ and up', icon: 'profilometer' },
  { _id: 'g2', name: 'Diatest Gage', range: '.125″ – .875″', icon: 'diatest' },
  { _id: 'g3', name: 'Federal Air Gage', range: 'Range not listed', icon: 'air' },
  { _id: 'g4', name: 'Sunnen Dial Bore Gages', range: '.495″ – 18″', icon: 'dial' },
  { _id: 'g5', name: 'Sunnen PG Gages', range: '.090″ – 3.750″', icon: 'pg' },
];

const industryList: Omit<Industry, 'onServices'>[] = [
  { _id: 'i1', name: 'Aerospace', icon: 'plane', onHome: true },
  { _id: 'i2', name: 'Agricultural', icon: 'tractor' },
  { _id: 'i3', name: 'Automotive', icon: 'car', onHome: true },
  { _id: 'i4', name: 'Commercial', icon: 'building', onHome: true },
  { _id: 'i5', name: 'Defense', icon: 'shield', onHome: true },
  { _id: 'i6', name: 'Electronic', icon: 'chip' },
  { _id: 'i7', name: 'Energy', icon: 'bolt' },
  { _id: 'i8', name: 'Machine Tool', icon: 'wrench' },
  { _id: 'i9', name: 'Manufacturing', icon: 'factory', onHome: true },
  { _id: 'i10', name: 'Marine', icon: 'anchor', onHome: true },
  { _id: 'i11', name: 'Medical', icon: 'medical', onHome: true },
  { _id: 'i12', name: 'Military', icon: 'shield' },
  { _id: 'i13', name: 'Motorcycle', icon: 'motorcycle' },
  { _id: 'i14', name: 'Oil & Gas', icon: 'oil', onHome: true },
];
/** The services page lists twelve; Defense & Manufacturing only appear on Home. */
export const industries: Industry[] = industryList.map((i) => ({
  ...i,
  onServices: !['Defense', 'Manufacturing'].includes(i.name),
}));

export const certifications: Certification[] = [
  { _id: 'c1', code: 'AS9003', issuer: 'Registered' },
  { _id: 'c2', code: 'ASQR-01', issuer: 'UTC' },
  { _id: 'c3', code: 'RPS20.17', issuer: 'Goodrich Aerostructures' },
  { _id: 'c4', code: 'S1000', issuer: 'General Electric' },
];

export const capabilities: Capability[] = [
  ['Orientation', 'In-Line'], ['Orientation', 'Horizontal'], ['Orientation', 'Vertical'],
  ['Geometry', 'Off-Set'], ['Geometry', 'Key-Ways'], ['Geometry', 'Fixturing for Complex Geometries'],
  ['Part type', 'Pipes'], ['Part type', 'Tubes'], ['Part type', 'Blocks'], ['Part type', 'Molds'],
  ['Program', 'Experimental'],
].map(([group, name], i) => ({ _id: `cap-${i + 1}`, order: i + 1, group, name }));

export const processSteps: ProcessStep[] = [
  { _id: 'p1', order: 1, title: 'Send your print', text: 'Upload PDF, TIFF or JPG, or email it over.' },
  { _id: 'p2', order: 2, title: 'We respond', text: 'Same or next-day, from a real person.' },
  { _id: 'p3', order: 3, title: 'We quote it', text: 'One-off prototype or production run.' },
  { _id: 'p4', order: 4, title: 'Parts back', text: 'Fast turnaround, 24 hr rush available.' },
];

export const jobs: Job[] = [
  {
    _id: 'job-honing-machine-operator', title: 'Honing Machine Operator', slug: 'honing-machine-operator', active: true, order: 1,
    tags: ['Full-time', 'Machining', 'Sunnen', 'Plainville, CT'],
    highlights: [
      'Full-time, on site in Plainville, CT', '2+ years in a machine shop',
      'Experience on Sunnen honing machines', 'High school diploma or equivalent',
    ],
    summary: [
      { heading: 'Experience', items: [{ label: 'Machine shop', value: '2+ years' }, { label: 'Equipment', value: 'Sunnen honing machines' }] },
      { heading: 'Pay', items: [{ label: 'Compensation', value: 'According to skill level' }, { label: 'Schedule', value: 'Full-time' }] },
      { heading: 'Benefits', items: [{ label: 'Health', value: 'Medical coverage' }, { label: 'Retirement · time off', value: '401(k) · Vacation' }] },
      { heading: 'Education', items: [{ label: 'Minimum', value: 'High school diploma' }] },
    ],
    duties: [
      "Read blueprints and job orders for product specifications such as dimensions, tolerances, and number of parts to be honed, speeds, feed rates, work-holding fixtures, and honing tools to be used.",
      "Measure honed work-piece for conformance to specifications, using measuring instruments, such as preset gauges, micrometers, & calipers.",
      "Identify and obtain proper materials",
      "Perform detailed work within precise limits and accuracy",
      "Follow written and spoken instruction",
      "Perform a variety of duties that will change often",
    ],
  },
];

export const contacts: Contact[] = [
  { _id: 'ct1', role: 'General manager', name: 'Ema Hysenllari', email: 'ema@cthone.com', phone: '860.736.4338' },
  { _id: 'ct2', role: 'Logistics manager', name: 'Jessica Lepage', email: 'jess@cthone.com', phone: '860.747.3884' },
  { _id: 'ct3', role: 'Quotes and questions', email: 'info@cthone.com' },
  { _id: 'ct4', role: 'Invoices and credit', email: 'accounting@cthone.com' },
];

/* ------------------------------------------------------------------ */
/* Page singletons                                                     */
/* ------------------------------------------------------------------ */
const envelope = {
  heading: 'Can we do your part?',
  columns: [
    { heading: 'Dimensions', items: [{ label: 'Bore diameter (I.D.)', value: '.060″ – 18″' }, { label: 'Part length', value: 'Up to 12 ft' }] },
    { heading: 'Precision', items: [{ label: 'Tolerance', value: '± .00005″', note: 'fifty millionths' }, { label: 'Surface finish', value: '4 µin Ra', note: 'material dependent' }] },
    { heading: 'Scope', items: [{ label: 'Materials', value: 'Steel, Al, Ti' }, { label: 'Volume', value: '1 pc → production' }] },
    { heading: 'Turnaround', items: [{ label: 'Standard lead', value: '5–7 business days', accent: true }, { label: 'Rush service', value: '24 hr available' }] },
  ],
};

export const pages = {
  project: {
    relatedHeading: 'Capable for all your needs',
    relatedText: 'At CT Hone, Inc., we specialize in providing precision I.D. honing services to customers in a variety of industries. Our state-of-the-art facility and equipment, as well as our skilled staff, gives us the ability to meet the most challenging honing requirements. Here are just a few examples of I.D. honing projects that we have completed for our customers.',
    rfqHeading: 'Have a part like this?',
    // {material} is replaced with the project's material (e.g. "aluminum"), or "part" if none.
    rfqText: 'Send the print for your {material} part and we will quote it, same or next day. One-off prototypes through mid-volume production, with no minimum.',
  },

  home: {
    seo: {
      title: 'CT Hone | Precision I.D. Honing Services, Plainville CT',
      description: 'Custom tight tolerance I.D. honing from single pieces to production runs. AS9003:2012 registered, family owned since 1971.',
    },
    hero: {
      heading: 'Tight tolerance honing, one part or ten thousand.',
      text: 'CT Hone Inc. provides custom tight tolerance honing services from single piece applications to production runs',
      image: '/img/hero-honing-machine.png',
      primary: { label: 'Request a quote', href: '#quote' },
      secondary: { label: 'See our work', href: '#work' },
      stats: [
        { value: '5–7 days', label: 'Business-day lead', accent: true },
        { value: '24 hr', label: 'Rush service' },
        { value: '1 unit', label: 'Minimum order' },
        { value: '.060″–18″', label: 'I.D. range, to 12′ long' },
      ],
    },
    why: {
      heading: 'Why partner with CT Hone',
      image: '/img/why-jet.png',
      pillars: [
        { title: 'Can we do your part?', facts: ['Bore .060″ to 18″, to 12 ft long', 'Tolerance to .00005″', 'Steel, stainless, aluminum, titanium, exotics', 'One piece to full production'], link: { label: 'See full specs', href: '/honing-services#specs' } },
        { title: 'Can you trust us?', facts: ['AS9003:2012 registered', '50+ years, family owned and operated', 'Approved to GE S1000, Goodrich RPS20.17, UTC ASQR-01'], link: { label: 'About CT Hone', href: '/about' } },
        { title: 'How we work with you', facts: ['Same or next-day quotes', 'Fast turnaround, 24 hr rush', 'No minimum, prototype or volume'], link: { label: 'See our process', href: '#process' } },
      ],
    },
    work: { heading: 'Capable for all your needs', image: '/img/capabilities-gear.jpg' },
    industries: {
      heading: 'Industries served',
      text: 'CT Hone, Inc. provides precision I.D. honing services for a wide variety of industries. We are a family owned and operated company, with more than 50 years of experience in I.D. precision honing.',
      link: { label: 'Learn more', href: '/honing-services#industries' },
      figures: [
        { value: '.00005″', label: 'Tolerances up to' },
        { value: 'X-63', label: 'Microfinish' },
        { value: 'Custom', label: 'approach' },
      ],
      images: ['/img/industries-1.jpg', '/img/industries-2.jpg'],
    },
    proof: {
      heading: 'What our customers say',
      text: 'Trusted by OEMs and machine shops across aerospace, defense, and energy for tight-tolerance I.D. honing.',
      stat: { label: 'Rush service - Delivered in', value: '24hr' },
    },
    process: { heading: 'Print to parts, four steps', text: 'From drawing to finished part.', image: '/img/process.jpg', cta: 'Start with step one' },
    envelope: { ...envelope, link: { label: 'View full spec sheet', href: '/honing-services#specs' } },
  },

  honingServices: {
    seo: {
      title: 'Precision Honing Services | CT Hone',
      description: 'Expert I.D. honing: in line, vertical and horizontal, blind holes, off-set, key-ways, pipes, tubes and molds. ± .00005″ tolerance, 4 µin Ra finish.',
    },
    hero: {
      heading: 'Precision honing services for diverse industries',
      text: 'Expert I.D. honing: in line, vertical and horizontal, plus blind holes, off-set, key-ways, pipes, tubes, molds and much more.',
      image: '/img/services-hero.jpg',
      primary: { label: 'Request a quote', href: '#quote' },
      secondary: { label: 'View specifications', href: '#specs' },
      stats: [
        { value: '4 µin', label: 'Ra surface finish' },
        { value: '± .00005″', label: 'Tolerance held' },
        { value: '.060″–18″', label: 'Bore diameter' },
        { value: '12′', label: 'Maximum length' },
      ],
    },
    capabilities: {
      heading: 'Eleven ways we hone',
      text: 'Precision I.D. honing performed in line, vertical and horizontal, including blind holes, and fixturing built for complex geometries.',
      image: '/img/services-capabilities.jpg',
    },
    materials: {
      heading: 'Materials we hone',
      text: 'Alloy steels and aluminum through Inconel, Hastelloy and titanium, plus carbide, ceramic, graphite, plasma coatings and PTFE.',
    },
    specs: {
      heading: 'What we can hold',
      columns: [
        { heading: 'Dimensions', items: [{ label: 'Diameter (I.D.)', value: '.060″–18″' }, { label: 'Maximum length', value: 'Up to 12 ft' }] },
        { heading: 'Precision', items: [{ label: 'Tolerance', value: '± .00005″', note: 'fifty millionths' }, { label: 'Surface finish', value: '4 µin Ra', note: 'material dependent' }] },
        { heading: 'Scope', items: [{ label: 'Volume', value: '1 unit → mid volume' }, { label: 'Materials', value: '28 types' }] },
        { heading: 'Turnaround', items: [{ label: 'Standard lead', value: '5–7 business days', accent: true }, { label: 'Rush service', value: '24 hr available' }] },
      ],
    },
    equipment: {
      heading: 'Thirteen machines, five gages',
      text: 'Ten horizontal and three vertical honing machines, one of them built in house for long parts. Inspection is carried out in a climate-controlled facility.',
    },
    industries: {
      heading: 'Where these parts go',
      text: 'Twelve industries, from aerospace and military to medical, marine and oil & gas.',
      image: '/img/services-industries.jpg',
    },
    // Text from the live Webflow Honing Services page ("Intended Applications", "Secondary Services").
    applications: {
      heading: 'Intended applications',
      items: [
        'Aircraft Components', 'Boilers', 'Bushings', 'Construction Equipment', 'Engine Components',
        'Gears', 'Helicopter Components', 'Hydraulic Components', 'Medical', 'Machine Components',
        'Motorcycle', 'Rod Ends', 'Spindles', 'Turbine Components', 'Valves',
      ],
    },
    secondary: {
      heading: 'Secondary services',
      items: ['Grinding', 'Inspection'],
      note: 'All inspection is carried out in our climate controlled facility.',
    },
    approvals: {
      heading: 'Registered & approved',
      text: 'One registration, three customer approvals, and the secondary operations that keep a job in one shop.',
    },
    rfq: {
      heading: 'Have a part like this?',
      text: 'Send the print for your part and we will quote it, same or next day. One-off prototypes through mid-volume production, with no minimum.',
    },
  },

  about: {
    seo: {
      title: 'About CT Hone | Family Owned Since 1971',
      description: 'CT Hone, Inc. has honed to tight tolerance for over 50 years from a climate-controlled facility in Plainville, Connecticut.',
    },
    hero: {
      heading: 'Family owned & operated since 1971',
      text: 'CT Hone, Inc. has been in business for over 50 years, honing to tight tolerance from a climate-controlled facility in Plainville, Connecticut.',
      image: '/img/about-hero.jpg',
    },
    quote: {
      text: 'Continuously meeting customer needs through collaboration, innovation and sustainability. Providing value and technical excellence without compromise.',
      name: 'Ema Hysenllari',
      role: 'General Manager',
      photo: '/img/about-portrait.jpg',
    },
    story: {
      heading: 'Built over fifty years',
      paragraphs: [
        'CT Hone, Inc. was established in 1971 and has operated for more than fifty years. We provide I.D. honing services for aerospace, automotive, commercial, defense, manufacturing, marine, medical and oil & gas applications, from a climate-controlled facility.',
        'The business is in a growth phase, investing in people and equipment. Our team is our greatest asset, and we are committed to attracting and retaining talent while creating a supportive workplace culture.',
        'We are upgrading our equipment and technology to increase efficiency and meet rising demand.',
        // From the live Webflow About page.
        'We are located at 9 Grace Avenue in Plainville, CT and can provide I.D. honing services to companies in the United States, Canada and Mexico.',
      ],
      valuesHeading: 'Our core values',
      values: ['Expertise you trust.', 'Reliable. Proven. Precise.', 'Value without compromise.'],
      figures: [
        { value: 'Expertise', label: 'you trust' },
        { value: 'X-63', label: 'Microfinish' },
        { value: 'Custom', label: 'approach' },
      ],
    },
    registration: { heading: 'Registration and paperwork' },
  },

  contact: {
    seo: {
      title: 'Contact CT Hone | Plainville, CT',
      description: 'Speak directly with the team behind CT Hone. Quotes the same or next business day.',
    },
    eyebrow: 'Contact',
    heading: 'Speak directly with the team behind CT Hone',
    text: 'Got a question or want to explore how we can help? Reach out. Our team is ready to assist, no strings attached.',
    directoryHeading: 'Who to ask',
    mapImage: '/img/contact-map.png',
  },

  careers: {
    seo: {
      title: 'Careers at CT Hone | Honing Jobs in Plainville, CT',
      description: 'Steady, skilled work for machinists ready to build a career in precision honing.',
    },
    heading: 'Careers at CT Hone',
    intro: 'CT Hone is a family-owned honing shop in Plainville, Connecticut. We have held tight tolerances on aerospace bores since 1971, and we train the people who hold them.',
    statement: 'Over 50 years of tight-tolerance I.D. honing, done by people who know the machines. One building, one craft, and a team that stays.',
    statementSub: 'We value our employees not only for their experience, knowledge and skills, but also for their enthusiasm.',
    openingsLead: 'Join a family-owned shop and work alongside people who know the machines.',
    beforeYouApply: 'No forms or portals. Email your résumé or give us a call, and tell us about the machines you have run.',
    reachUs: 'We read every résumé. Call during shop hours to talk to someone on the floor.',
    // [text] = amber chip, / = line break on desktop.
    headline: 'CT Hone [1971] offers steady, skilled work / for machinists ready to build / a career [± .00005″] in precision honing.',
    // Figma order: split-intro photo, collage 1-5 (3 = tall centre), before-you-apply photo.
    images: ['/img/careers/intro.jpg', '/img/careers/collage-1.jpg', '/img/careers/collage-2.jpg', '/img/careers/collage-3.jpg', '/img/careers/collage-4.jpg', '/img/careers/collage-5.jpg', '/img/careers/apply.jpg'],
  },
};

export type Pages = typeof pages;
