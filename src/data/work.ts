// VERBATIM from the live site's /portfolio/ and /our-work/ pages (captured 25 November 2026).
// Photographs are the client's own, taken from the old site at full size. Titles are kept exactly
// as published (including the spelling "North Sheilds", flagged for the client in the delivery note).

export interface Photo { image: string; alt: string; caption?: string }
export interface Stage { h2: string; text: string; photos: Photo[] }
export interface Project {
  slug: string; title: string; metaTitle: string; description: string;
  location: string; category: string; categories: string[]; completed: string; iso: string; type?: string;
  intro: string[];
  summary?: { requirement: string; work: string; result: string };
  excerpt: string;
  cover: string;
  stages: Stage[];
  ctaH2: string;
}

const T = (t: string) => `${t} – Nifty Fixes North East`;
const cl = 'Replacement of Wooden Cladding with Anthracite Grey Composite Panels';
const fl = 'Laminate Flooring Replacement and Skirting Board Installation';

export const projects: Project[] = [
  {
    slug: 'kitchen-tap-replacement-in-north-east-england',
    title: 'Kitchen Tap Replacement in North East England', metaTitle: T('Kitchen Tap Replacement in North East England'),
    description: 'A worn pull-out kitchen tap was replaced with a chrome mixer tap, with connections checked and the installation tested for leaks and operation.',
    excerpt: 'A worn pull-out kitchen tap was replaced with a chrome mixer tap, with connections checked and the installation tested for leaks and operation.',
    location: 'Newcastle upon Tyne', category: 'Nifty Fixes Projects', categories: [], completed: '2 November 2026', iso: '2026-11-02',
    intro: [
      'Kitchen Tap Replacement',
      'A worn pull-out kitchen tap with a faulty spray/jet selector was removed and replaced with a chrome kitchen mixer tap.',
      'The replacement tap was securely fitted, with connections checked before testing for leaks and correct operation.',
      'The finished installation gives the sink area a cleaner, more modern appearance while restoring everyday use.',
      'Location: North East England',
    ],
    cover: 'work/tap/after-1',
    stages: [
      { h2: 'Completed work', text: 'Final images showing the completed work.', photos: [
        { image: 'work/tap/after-1', alt: 'Chrome kitchen mixer tap fitted at a stainless-steel sink beneath a tiled splashback.', caption: 'Installed chrome kitchen mixer tap at the kitchen sink.' },
        { image: 'work/tap/after-2', alt: 'Chrome kitchen mixer tap running water into a stainless-steel kitchen sink.', caption: 'The replacement tap shown running during testing.' },
        { image: 'work/tap/after-3', alt: 'Chrome kitchen mixer tap with a stream of water running into a stainless-steel sink.', caption: 'Water-flow view of the installed kitchen tap.' },
        { image: 'work/tap/after-4', alt: 'Close view of a chrome kitchen mixer tap installed at a stainless-steel sink.', caption: 'Completed chrome mixer tap installation.' },
      ] },
    ],
    ctaH2: 'Need help with a similar project?',
  },
  {
    slug: 'door-closer-replacement-in-gateshead',
    title: 'Door Closer Replacement in Gateshead', metaTitle: T('Door Closer Replacement in Gateshead'),
    description: 'A failed, leaking door closer was removed and replaced at an HMO property in Gateshead, with the new unit adjusted and checked for operation.',
    excerpt: 'A failed, leaking door closer was removed and replaced at an HMO property in Gateshead, with the new unit adjusted and checked for operation.',
    location: 'Gateshead', category: 'Nifty Fixes Projects', categories: [], completed: '8 October 2026', iso: '2026-10-08',
    intro: [
      'The existing door closer at this HMO property had failed internally and split, causing hydraulic oil to spray from the unit whenever the door was operated.',
      'The damaged closer was removed and replaced with a new unit suitable for the door. The new closer was securely installed, adjusted and checked through the door\'s full range of movement to confirm correct operation.',
      'We also cleaned away the oil that had been sprayed onto the surrounding wall and door area by the failed unit.',
      'A relatively small repair, but an important one for restoring controlled and reliable operation of a frequently used door.',
    ],
    cover: 'work/closer/after-3',
    stages: [
      { h2: 'Completed work', text: 'Final images showing the completed work.', photos: [
        { image: 'work/closer/after-1', alt: 'White internal door with a silver door closer fitted at the top.', caption: 'Completed door closer installation on a white internal door.' },
        { image: 'work/closer/after-2', alt: 'Silver door closer arm connected between an open white door and its frame.', caption: 'Replacement door closer arm shown with the door open.' },
        { image: 'work/closer/after-3', alt: 'Close view of a silver door closer fitted near the top of a white panelled door.', caption: 'Close view of the replacement door closer and arm.' },
        { image: 'work/closer/after-4', alt: 'Silver door closer and arm fitted at the top corner of a white door.', caption: 'Replacement door closer fitted to the door and frame.' },
      ] },
    ],
    ctaH2: 'Need help with a similar project?',
  },
  {
    slug: 'bath-resealing-in-north-sheilds',
    title: 'Bath Resealing in North Sheilds', metaTitle: T('Bath Resealing in North Sheilds'),
    description: 'Deteriorated, discoloured bath silicone was removed and renewed with fresh white sanitary silicone.',
    excerpt: 'Deteriorated, discoloured bath silicone was removed and renewed with fresh white sanitary silicone.',
    location: 'North Sheilds', category: 'Nifty Fixes Projects', categories: [], completed: '14 September 2026', iso: '2026-09-14',
    intro: [
      'The existing silicone seal around this bath had deteriorated over time, becoming discoloured, yellowed and affected by mould.',
      'The old silicone was carefully removed from around the bath perimeter and adjoining tiled areas before the surfaces were prepared for resealing.',
      'Fresh white sanitary silicone was then applied to provide a clean, neat finish and restore the seal between the bath and surrounding tiled surfaces.',
      'A relatively simple maintenance job, but one that made a noticeable difference to both the appearance and condition of the bathroom.',
    ],
    cover: 'work/bath/after-3',
    stages: [
      { h2: 'Before work started', text: 'Images showing the original condition before work started.', photos: [
        { image: 'work/bath/before-1', alt: 'Close view of discoloured sealant along the edge between a white bath and grey wall tiles.', caption: 'Before: discoloured and deteriorated silicone along the bath edge.' },
        { image: 'work/bath/before-2', alt: 'Bath corner with discoloured sealant visible along the tiled wall and shower-screen edge.', caption: 'Before: worn sealant around the bath corner.' },
        { image: 'work/bath/before-3', alt: 'Overhead view of a bath with discoloured sealant visible around tiled edges.', caption: 'Before: existing silicone visible around the bath perimeter.' },
      ] },
      { h2: 'Work in progress', text: 'Images showing the preparation and installation stages.', photos: [
        { image: 'work/bath/progress-1', alt: 'Close view of a bath tap area with a dark gap visible at the edge between the bath and wall tiles.', caption: 'During preparation: old sealant removed from the bath edge.' },
        { image: 'work/bath/progress-2', alt: 'Overhead view of a bath with a sealant applicator placed inside and an unsealed tiled edge visible.', caption: 'During preparation for resealing.' },
        { image: 'work/bath/progress-3', alt: 'View of a bath edge beneath grey wall tiles with an unsealed joint visible.', caption: 'During preparation for resealing.' },
        { image: 'work/bath/progress-4', alt: 'View of a bath edge below grey wall tiles with a narrow dark gap visible before sealing.', caption: 'During preparation: bath edge before fresh silicone.' },
        { image: 'work/bath/progress-5', alt: 'View of a bath edge beneath grey wall tiles with an unsealed joint visible.', caption: 'During preparation: old silicone removed from this section.' },
      ] },
      { h2: 'Completed work', text: 'Final images showing the completed work.', photos: [
        { image: 'work/bath/after-1', alt: 'Overhead view of a white bath beside grey tiled walls with a white seal visible along the tiled edge.', caption: 'Completed bath perimeter resealing.' },
        { image: 'work/bath/after-2', alt: 'White bath below grey wall tiles with a fresh white seal visible along the upper bath edge.', caption: 'Completed section of renewed bath seal.' },
        { image: 'work/bath/after-3', alt: 'Bath corner beside grey wall tiles with fresh white silicone along the bath edge and vertical corner.', caption: 'Completed corner resealing.' },
        { image: 'work/bath/after-4', alt: 'Bath tap area beside grey wall tiles with a fresh white seal visible along the bath edge.', caption: 'Completed resealing around the tap end of the bath.' },
      ] },
    ],
    ctaH2: 'Need help with a similar project?',
  },
  {
    slug: 'exterior-door-restoration-in-central-newcastle',
    title: 'Exterior Door Restoration in Central Newcastle', metaTitle: T('Exterior Door Restoration in Central Newcastle'),
    description: 'Two weathered external doors were prepared and redecorated inside and out with a black satin exterior-grade finish.',
    excerpt: 'Two weathered external doors were prepared and redecorated inside and out with a black satin exterior-grade finish.',
    location: 'Central Newcastle upon Tyne', category: 'Nifty Fixes Projects', categories: [], completed: '12 August 2026', iso: '2026-08-12',
    intro: [
      'The existing paintwork to both the front and rear external doors had become worn and weathered over time. The rear door in particular had suffered significant deterioration, leaving the finish faded, patchy and looking tired.',
      'Both doors were thoroughly prepared and sanded to remove loose and deteriorated paint, smooth the existing surfaces and provide a sound base for the new finish. The front and rear doors were prepared and redecorated inside and out.',
      'A high-quality, self-priming exterior-grade black satin finish was then applied, restoring the appearance of the doors while providing a durable coating suitable for continued exposure to everyday use and the weather.',
      'The result is a substantial improvement from the original condition, bringing both doors back to life with a smart, clean and consistent black finish while retaining their existing character.',
    ],
    cover: 'work/doors/after-1',
    stages: [
      { h2: 'Before work started', text: 'Images showing the original condition before work started.', photos: [
        { image: 'work/doors/before-1', alt: 'Front exterior panelled door with a worn black painted finish.', caption: 'Pre-work view of the front door showing worn paintwork.' },
        { image: 'work/doors/before-2', alt: 'Rear exterior door with a glazed upper panel and worn black paintwork.', caption: 'Pre-work view of the rear door.' },
      ] },
      { h2: 'Work in progress', text: 'Images showing the preparation and installation stages.', photos: [
        { image: 'work/doors/progress-1', alt: 'Close view of a front door with weathered paint and exposed areas on the panelled surface.', caption: 'Close pre-work view showing deteriorated paintwork on the front door.' },
        { image: 'work/doors/progress-2', alt: 'Inside view of a white panelled door with worn paint around panels and letter openings.', caption: 'Pre-work interior view showing worn paintwork.' },
        { image: 'work/doors/progress-3', alt: 'Rear glazed door during sanding, with bare wood and remaining dark paint visible.', caption: 'Rear door during surface preparation.' },
        { image: 'work/doors/progress-4', alt: 'Rear door opened during sanding, showing prepared edges and surfaces.', caption: 'Rear door during preparation.' },
      ] },
      { h2: 'Completed work', text: 'Final images showing the completed work.', photos: [
        { image: 'work/doors/after-1', alt: 'Completed front panelled door with a black satin finish.', caption: 'Completed front door with a black satin finish.' },
        { image: 'work/doors/after-2', alt: 'Completed interior view of a panelled door with a black finish.', caption: 'Completed interior door finish.' },
        { image: 'work/doors/after-3', alt: 'Completed rear glazed door with a black finish, viewed from outside.', caption: 'Completed rear door exterior.' },
        { image: 'work/doors/after-4', alt: 'Completed rear door with a glazed upper panel, viewed from inside.', caption: 'Completed rear door interior.' },
        { image: 'work/doors/after-5', alt: 'Completed rear glazed door opened outward in a brick-walled passage.', caption: 'Completed rear door viewed open from outside.' },
        { image: 'work/doors/after-6', alt: 'Completed rear door opened outward beside a brick wall.', caption: 'Completed rear door and frame viewed from outside.' },
      ] },
    ],
    ctaH2: 'Need help with a similar project?',
  },
  {
    slug: 'replacement-of-wooden-cladding-with-anthracite-grey-composite-panels',
    title: cl, metaTitle: T(cl),
    description: 'Replacement of worn wooden cladding with anthracite grey composite panels, refreshed roof fascia and lead flashing for a modern, durable finish.',
    excerpt: 'Replacement of worn wooden cladding with anthracite grey composite panels, refreshed roof fascia and lead flashing for a modern, durable finish.',
    location: 'Newcastle upon Tyne', category: 'Joinery', categories: ['Joinery'], completed: '29 July 2025', iso: '2025-07-29', type: 'Residential',
    intro: [
      'Replacement of Wooden Cladding with Anthracite Grey Composite Panels Deteriorated wooden cladding, including peeling white paint and signs of rot, was removed and replaced with anthracite grey composite panels. The new cladding provides a modern, low-maintenance exterior finish with a more cohesive appearance. The existing white roof fascia boards and lead flashing beneath the windows were also carefully spray-painted to refresh their appearance. Together, these updates have created a cleaner, more contemporary exterior and improved the building’s weather resistance.',
    ],
    summary: {
      requirement: 'Existing wooden cladding had peeling paint and signs of rot and required replacement.',
      work: 'Deteriorated timber cladding was removed, anthracite grey composite panels were fitted, and the existing fascia boards and lead flashing were spray-painted.',
      result: 'A cleaner, cohesive and low-maintenance exterior finish with improved weather resistance.',
    },
    cover: 'work/cladding/after-1',
    stages: [
      { h2: 'Before work started', text: 'Original wooden cladding showing peeling paint and deterioration.', photos: [
        { image: 'work/cladding/before-1', alt: `${cl} — before work started photograph` },
        { image: 'work/cladding/before-2', alt: `${cl} — before work started photograph` },
        { image: 'work/cladding/before-3', alt: `${cl} — before work started photograph` },
      ] },
      { h2: 'Work in progress', text: 'Installation of the replacement composite cladding.', photos: [
        { image: 'work/cladding/progress-1', alt: `${cl} — work in progress photograph` },
      ] },
      { h2: 'Completed work', text: 'Finished anthracite grey cladding and refreshed surrounding details.', photos: [
        { image: 'work/cladding/after-1', alt: `${cl} — completed work photograph` },
        { image: 'work/cladding/after-2', alt: `${cl} — completed work photograph` },
      ] },
    ],
    ctaH2: 'Planning flooring or joinery work?',
  },
  {
    slug: 'removal-and-lay-new-laminate-flooring',
    title: fl, metaTitle: T(fl),
    description: 'The project involved the careful removal of the existing laminate flooring, which had become worn and damaged over time. Once the old flooring was fully taken up, the',
    excerpt: 'The project involved the careful removal of the existing laminate flooring, which had become worn and damaged over time. Once the old flooring was fully taken up, the new laminate flooring, chosen by the client to suit their preferences, was expertly installed. To complete the transformation and ensure a polished appearance, new skirting boards were […]',
    location: 'Newcastle upon Tyne', category: 'Flooring, Joinery', categories: ['Flooring', 'Joinery'], completed: '6 June 2025', iso: '2025-06-06',
    intro: [
      'The project involved the careful removal of the existing laminate flooring, which had become worn and damaged over time. Once the old flooring was fully taken up, the new laminate flooring, chosen by the client to suit their preferences, was expertly installed. To complete the transformation and ensure a polished appearance, new skirting boards were fitted where necessary. This attention to detail resulted in a neat and seamless finish around the entire room, enhancing both the aesthetic and functional qualities of the space.',
    ],
    summary: {
      requirement: 'The worn and damaged laminate flooring needed to be removed and replaced with the customer’s chosen finish, with new skirting fitted where required.',
      work: 'The old flooring was removed, new underlay and laminate flooring were installed, and new skirting was fitted where required.',
      result: 'A cleaner and more consistent floor finish with neatly completed edges around the room.',
    },
    cover: 'work/flooring/after-1',
    stages: [
      { h2: 'Work in progress', text: 'Images showing the preparation and installation stages.', photos: [
        { image: 'work/flooring/progress-1', alt: `${fl} — work in progress photograph`, caption: 'Underlay for fridge/freezer' },
        { image: 'work/flooring/progress-2', alt: `${fl} — work in progress photograph`, caption: 'Underlay for galley kitchen' },
      ] },
      { h2: 'Completed work', text: 'Final images showing the completed flooring and skirting.', photos: [
        { image: 'work/flooring/after-1', alt: `${fl} — completed work photograph`, caption: 'Final floor galley kitchen' },
        { image: 'work/flooring/after-2', alt: `${fl} — completed work photograph`, caption: 'final floor with new skirting for fridge/freezer' },
      ] },
    ],
    ctaH2: 'Planning flooring or joinery work?',
  },
];

export const projectShared = {
  kicker: 'Completed project',
  summaryHeads: { requirement: 'The requirement', work: 'Work completed', result: 'Result' },
  facts: { location: 'Location', category: 'Category', completed: 'Completed', type: 'Project type' },
  cta: {
    label: 'Need something similar?',
    text: 'Tell us what needs doing, the type of property and your broad location. We’ll review the scope and advise on the right next step for your project.',
    primary: { label: 'Request a quotation', href: '/job-assistant' },
    secondary: { label: 'View property maintenance services', href: '/services' },
    ticks: ['Clear scope', 'Personal review', 'No obligation'],
    note: 'Every project is reviewed individually. Final scope and pricing are confirmed before work is arranged.',
  },
};

export const portfolio = {
  title: 'Recent Property Maintenance Work | Nifty Fixes North East',
  description: 'Browse consistently presented completed projects by category and discuss repairs, improvements or repeat property-maintenance support.',
  eyebrow: 'Completed projects',
  h1: 'Completed work, presented as useful evidence',
  lead: 'Browse selected approved Nifty Fixes North East projects by category. Public entries omit customer, tenant, exact address, pricing and access details.',
  primary: { label: 'View completed projects', href: '#projects' },
  secondary: { label: 'Tell us about your project', href: '/about-us/contact-us' },
  heroImageAlt: 'Painted interior doors and finishing work completed by Nifty Fixes North East',
  grid: { label: 'Project portfolio', h2: 'Filter completed work by category', text: 'Before and progress photographs appear only where suitable and approved. Every published record includes completed-work photography.' },
  filters: ['All projects', 'Flooring', 'Joinery'],
  privacy: { label: 'Privacy-led presentation', h2: 'Useful evidence without exposing the property or customer', text: 'Images are validated and re-encoded to remove embedded camera and location metadata. Public copy uses only the information necessary to describe the work.' },
  cta: { h2: 'Discuss a similar requirement', text: 'Send the property type, broad location, intended outcome and photographs of the issue. A previous project does not create a standard scope or fixed price for another property.' },
};

// VERBATIM from /reviews/ — wording, punctuation and attribution exactly as published.
export interface Review { service: string; body: string[]; name: string; title: string; source: string; date: string }
export const reviews: Review[] = [
  { service: 'Electrical services', name: 'Amanda', title: 'Professional, efficient, and very tidy', source: 'NFNE website review', date: '9 February 2026',
    body: ['Extremely happy with the work done. Mike sorted out a complicated mess of old cabling and trunking in my new flat, leaving everything looking clean and professional. He also fixed a dodgy light switch and cleaned up some poor DIY left by the previous owners. Great communication and high-quality work. Would definitely hire again!'] },
  { service: 'Property maintenance and small works', name: 'Pam', title: 'Renew skirting boards', source: 'NFNE website review', date: '4 November 2025',
    body: ['Mike from niftyfixes gave quote to renew and paint skirting boards in hallway. From start to finish Mike gave clear update on arrival times and work as he completed it . Professional job done. Tidied up before he left, which didn’t need to be done again as with previous companies we have used. Happy with finished look. Definitely recommend and will be using again.'] },
  { service: 'Outdoor maintenance and clearance', name: 'Amanda', title: 'From jungle to tidy', source: 'NFNE website review', date: '20 September 2025',
    body: ['If you are looking for someone reliable who keeps you up to date at every stage Mike is your man', 'Arrived early ready to get started and cleaned up when finished', 'My garden went from a total jungle to looking great ( I am no longer embarrassed to be seen in it)', 'Will definitely use again'] },
  { service: 'Other property support', name: 'Emma', title: 'Amazing service', source: 'NFNE website review', date: '19 September 2025',
    body: ['I have had this company do multiple jobs now and every time they do a job they exceed expectations. They are hard working dedicated and reliable. I have recommended them to everyone I know and they will always be my 1st point on contract for any future work. Fantastic guys, fantastic work an absolute pleasure to deal with.'] },
];
export const verifiedLabel = 'Verified customer';
