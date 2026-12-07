// VERBATIM from the live site's /services/ pages (captured 25 November 2026). Nothing invented.
// `run` ties each service to one of the seven runs of the line in the house mark (src/data/mark.json).

export type Block =
  | { kind: 'cards'; label: string; h2: string; intro?: string; cards: { h3: string; text: string }[] }
  | { kind: 'list'; label: string; h2: string; intro?: string; items: string[] }
  | { kind: 'text'; label: string; h2: string; text: string };

export interface Service {
  slug: string;
  nav: string;          // name used in the old navigation
  short: string;        // one-line description from the services index
  indexLink: string;    // link label from the services index
  title: string; description: string;
  eyebrow: string; h1: string; lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  ticks: { title: string; text: string }[];
  blocks: Block[];
  pricing?: { h2: string; text: string };
  cta: { h2: string; text: string };
  image?: string; imageAlt?: string;
  formValue: string;    // matching option in the enquiry form
  run: string;
}

const call = { label: 'Call 0191 810 8301', href: 'tel:+441918108301' };
const sharedTicks = [
  { title: 'Grouped visits', text: 'Compatible task lists reviewed together.' },
  { title: 'Professional finish', text: 'Careful work within the confirmed scope.' },
  { title: 'Homes and rentals', text: 'Support around occupied and managed property.' },
  { title: 'Clear scope', text: 'Materials and exclusions identified where practical.' },
];

export const services: Service[] = [
  {
    slug: 'handyman-services', run: 'left', formValue: 'Property maintenance and small works',
    nav: 'Property Maintenance & Small Works',
    short: 'Doors, fittings, minor repairs, installation tasks, making good and grouped maintenance lists.',
    indexLink: 'View property maintenance',
    title: 'Handyman Newcastle & Gateshead | Nifty Fixes North East',
    description: 'Professional property repairs, installations and grouped small works for homeowners, landlords and managed properties across the North East.',
    eyebrow: 'Property maintenance',
    h1: 'Handyman and property repairs in Newcastle and Gateshead',
    lead: 'Practical repairs, installations, making good and grouped task lists for homeowners, landlords and managed properties, subject to confirmed scope.',
    primary: { label: 'Send a maintenance list', href: '/about-us/contact-us?service=handyman-services' },
    secondary: call,
    image: 'misc/bath-panel', imageAlt: 'Property maintenance and installation work by Nifty Fixes North East',
    ticks: sharedTicks,
    blocks: [
      { kind: 'cards', label: 'When this route works best', h2: 'Defined jobs that need practical multi-trade attention', intro: 'This service suits the awkward collection of smaller issues that still need proper assessment, materials and a tidy finish.', cards: [
        { h3: 'Repair lists', text: 'Doors, hinges, handles, fittings, shelves, fixtures and other bounded defects.' },
        { h3: 'Property preparation', text: 'Snagging, changeover tasks, local making good and readiness work before occupation or handover.' },
        { h3: 'Small installations', text: 'Suitable fixtures, furniture, appliances and accessories where the fixing and connection requirements are appropriate.' },
      ] },
      { kind: 'list', label: 'How the work is reviewed', h2: 'The information needed before quoting', intro: 'Good photographs and measurements can avoid an unnecessary first visit, but concealed defects or uncertain fixing conditions may still require inspection.', items: [
        'The complete task list rather than one issue at a time',
        'Property type and occupancy',
        'Photographs showing the full item and surrounding area',
        'Approximate dimensions, product links or model numbers where relevant',
        'Parking, access, working-hour and building-management restrictions',
      ] },
      { kind: 'list', label: 'Scope boundaries', h2: 'Clear responsibility before work starts', intro: 'Regulated, structural, specialist or high-risk work is reviewed separately and may require another competent contractor.', items: [
        'No assumption that concealed substrates, services or fixings are sound',
        'Electrical, gas, asbestos, structural and specialist fire-safety work only where confirmed within competence and scope',
        'Materials, parking, travel, waste and variations identified separately where applicable',
        'Decoration is localised unless complete surfaces are expressly included',
      ] },
      { kind: 'text', label: 'Completed outcome', h2: 'Useful repairs with a tidy, accountable finish', text: 'The agreed task list is worked through, changes are raised before proceeding and completion information is provided at the level agreed for the job.' },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Starting rates, travel, waste and quotation information are kept together in one clear guide.' },
    cta: { h2: 'Send the repair list', text: 'Include one message with the complete list, postcode, access details and clear photographs. We will advise whether it can be quoted remotely or needs a visit.' },
  },
  {
    slug: 'electrical-services', run: 'stem', formValue: 'Electrical services',
    nav: 'Electrical Services',
    short: 'Fault finding, suitable minor works and appliance installation subject to the confirmed technical scope.',
    indexLink: 'View electrical services',
    title: 'Electrical Services Newcastle & North East | NFNE',
    description: 'Practical electrical repairs, minor works and appliance installation for homes, landlords and small businesses across the North East.',
    eyebrow: 'Electrical services',
    h1: 'Electrical repairs and minor works in Newcastle and the North East',
    lead: 'Practical electrical attendance, suitable minor works and appliance installation, subject to confirmed scope, safety and competence requirements.',
    primary: { label: 'Discuss an electrical issue', href: '/about-us/contact-us?service=electrical-services' },
    secondary: call,
    image: 'misc/electrical', imageAlt: 'Electrical installation work by Nifty Fixes North East',
    ticks: [
      { title: 'Safety-led', text: 'Scope and technical requirements reviewed first.' },
      { title: 'Tidy workmanship', text: 'Respectful work with an appropriate finish.' },
      { title: 'Clear advice', text: 'Straightforward options around the reported issue.' },
      { title: 'Defined scope', text: 'Testing and certification confirmed where required.' },
    ],
    blocks: [
      { kind: 'cards', label: 'Typical enquiries', h2: 'Start with the symptom, not a guessed repair', cards: [
        { h3: 'Fault-led attendance', text: 'Reported socket, switch, light, accessory or appliance-supply issues that require inspection and diagnosis.' },
        { h3: 'Suitable minor works', text: 'Replacement accessories, fittings and clearly bounded alterations where the installation conditions are appropriate.' },
        { h3: 'Appliance installation', text: 'Connection and fitting of suitable appliances where services, isolation, access and manufacturer requirements are confirmed.' },
      ] },
      { kind: 'list', label: 'Before we quote', h2: 'Useful information for electrical work', intro: 'Photographs must be taken safely and should never require removal of covers or contact with live equipment.', items: [
        'What happened, when it started and whether it is intermittent',
        'Which circuit, room, fitting or appliance is affected',
        'Any tripping, heat, smell, visible damage or water ingress',
        'Consumer-unit and appliance model information where safely visible',
        'Whether power is currently isolated and whether the property is occupied',
      ] },
      { kind: 'text', label: 'Testing and certification', h2: 'Confirmed against the actual work', text: 'Testing, notification and certification requirements depend on the installation and scope. They are not implied by a general website service description and will be stated in the quotation or job record where applicable.' },
      { kind: 'text', label: 'Emergency and unsafe conditions', h2: 'Do not rely on a website enquiry for immediate danger', text: 'For fire, smoke, burning, exposed live parts or another immediate risk, isolate the supply only if it is safe to do so and contact the appropriate emergency service or electricity network operator.' },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Electrical and technical work is priced according to the confirmed diagnostic, testing and installation scope.' },
    cta: { h2: 'Describe the electrical issue', text: 'Explain the symptom, location, urgency and any safe observations. Include photographs only where they can be taken without disturbing electrical equipment.' },
  },
  {
    slug: 'pat-testing', run: 'loop', formValue: 'PAT testing',
    nav: 'PAT Testing',
    short: 'Portable-appliance checks, labels and records for suitable workplaces, furnished accommodation and managed sites.',
    indexLink: 'View PAT testing',
    title: 'PAT Testing Newcastle & North East | Nifty Fixes',
    description: 'Organised portable-appliance testing, labels and clear records for landlords, offices, furnished accommodation and small businesses across Newcastle and the North East.',
    eyebrow: 'PAT testing',
    h1: 'PAT testing in Newcastle and the North East',
    lead: 'Portable-appliance testing for agreed equipment in rental property, offices, furnished accommodation and suitable small workplaces, with useful labels and records.',
    primary: { label: 'Arrange PAT testing', href: '/about-us/contact-us?service=pat-testing' },
    secondary: call,
    ticks: [
      { title: 'Clear records', text: 'Testing results presented in a useful format.' },
      { title: 'Labels and reporting', text: 'The agreed site output is confirmed first.' },
      { title: 'Organised testing', text: 'Access and appliance quantities planned clearly.' },
      { title: 'Portfolio support', text: 'Suitable for single sites and repeat programmes.' },
    ],
    blocks: [
      { kind: 'cards', label: 'What the service provides', h2: 'A defined test inventory, labels and reporting', intro: 'The output is agreed around the number and type of appliances, access, operational restrictions and the reporting format required.', cards: [
        { h3: 'Visual examination', text: 'Accessible plugs, leads, casings and obvious conditions are checked as part of the agreed process.' },
        { h3: 'Electrical tests', text: 'Appropriate tests are selected for the equipment class and circumstances.' },
        { h3: 'Labels and records', text: 'Results are identified in a practical format for the agreed site or portfolio.' },
      ] },
      { kind: 'list', label: 'Who commonly requests it', h2: 'Landlords, offices, small businesses and managed accommodation', items: [
        'Independent landlords and furnished rental accommodation',
        'Small offices, shops and workplaces',
        'Letting or managing agents coordinating property inventories',
        'Managed properties and small portfolios',
        'Businesses needing an organised record of portable-equipment checks',
      ] },
      { kind: 'list', label: 'What we need before pricing', h2: 'Appliance numbers and access determine the practical scope', intro: 'A universal annual testing rule is not assumed. The appropriate maintenance and inspection approach depends on equipment, use, environment, risk and the dutyholder’s arrangements.', items: [
        'Approximate appliance quantity and equipment types',
        'Site address, opening hours and access contact',
        'Whether equipment can be unplugged and made available',
        'Any specialist, fixed, high-current or inaccessible equipment',
        'Required report fields, labels or asset references',
      ] },
      { kind: 'text', label: 'Boundaries and follow-on work', h2: 'PAT is not a fixed-wiring inspection', text: 'The service does not replace an EICR, fixed-installation inspection, appliance repair or manufacturer service. Defects, inaccessible equipment and recommended follow-on work are recorded and priced separately where appropriate.' },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Small-site guide pricing and larger-site quotation factors are set out in the central guide.' },
    cta: { h2: 'Request a PAT testing quotation', text: 'Send the site postcode, approximate appliance count, equipment types, access window and required reporting format.' },
  },
  {
    slug: 'cctv-installation', run: 'roof', formValue: 'CCTV installation or support',
    nav: 'CCTV Installation',
    short: 'Diagnostics, upgrades and coverage-led quotations for suitable homes and small premises.',
    indexLink: 'View CCTV support',
    title: 'CCTV Installation & Support | Newcastle & North East',
    description: 'CCTV diagnostics, upgrades and tailored installation quotations for homes, landlords and businesses across Newcastle and the North East.',
    eyebrow: 'CCTV installation',
    h1: 'CCTV installation and support in Newcastle and the North East',
    lead: 'Camera positions and system scope are reviewed around the property, lawful use and the customer’s practical recording requirements.',
    primary: { label: 'Discuss CCTV coverage', href: '/about-us/contact-us?service=cctv-installation' },
    secondary: call,
    ticks: [
      { title: 'Tailored coverage', text: 'Camera positions reviewed around the property.' },
      { title: 'Clean installation', text: 'Cable routes and disruption considered in scope.' },
      { title: 'Usable handover', text: 'Recording and access requirements agreed clearly.' },
      { title: 'Home and business', text: 'Systems reviewed for the property in front of us.' },
    ],
    blocks: [
      { kind: 'cards', label: 'Start with the outcome', h2: 'Identify what needs to be seen, recorded or reviewed', intro: 'Camera count alone does not define a useful system. Coverage, lighting, cable route, recording period, access method and privacy position all affect the design.', cards: [
        { h3: 'Existing-system support', text: 'Fault finding, camera replacement, recording checks and configuration where the installed system can be supported.' },
        { h3: 'Additional coverage', text: 'Review of blind spots, cable routes, recorder capacity and compatibility before adding equipment.' },
        { h3: 'New systems', text: 'A property-specific quotation following a suitable review or survey.' },
      ] },
      { kind: 'list', label: 'Information needed', h2: 'A useful first review', intro: 'Share the property type and required coverage without sending unnecessary images of neighbours, passers-by or private areas.', items: [
        'Reason for the system and areas requiring coverage',
        'Existing recorder, camera and network details where applicable',
        'Preferred viewing and recording arrangements',
        'Likely cable routes, power and router location',
        'Access, height and listed-building or landlord restrictions',
      ] },
      { kind: 'text', label: 'Privacy and responsibility', h2: 'The customer controls how the system is operated', text: 'Camera positioning and use may engage data-protection, employment, lease or neighbour considerations. NFNE can discuss practical positioning, but the customer remains responsible for lawful operation, notices, access controls, retention and disclosure.' },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Diagnostics may use the relevant technical rate. New or expanded systems require a defined written quotation.' },
    cta: { h2: 'Explain the coverage requirement', text: 'Send the property type, areas to cover, existing equipment details and photographs that avoid unnecessary personal information.' },
  },
  {
    slug: 'gardening', run: 'right', formValue: 'Outdoor maintenance and clearance',
    nav: 'Outdoor Maintenance',
    short: 'External upkeep, light clearance and agreed job-related waste support.',
    indexLink: 'View outdoor maintenance',
    title: 'Outdoor Property Maintenance | Newcastle & North East',
    description: 'Outdoor property maintenance, light clearance and agreed waste support for homes, landlords and managed sites across the North East.',
    eyebrow: 'Outdoor maintenance',
    h1: 'Outdoor property maintenance in Newcastle and the North East',
    lead: 'Defined outdoor maintenance, tidy-up and light-clearance work for homes, landlords and managed sites, subject to access, season and the agreed disposal route.',
    primary: { label: 'Describe the outdoor work', href: '/about-us/contact-us?service=gardening' },
    secondary: { label: 'View related projects', href: '/portfolio' },
    image: 'misc/garden', imageAlt: 'Outdoor property maintenance completed by Nifty Fixes North East',
    ticks: [
      { title: 'Quote-led work', text: 'Scope, access and exclusions confirmed clearly.' },
      { title: 'Waste routes agreed', text: 'Disposal is included only where stated in writing.' },
      { title: 'Homes and managed sites', text: 'Flexible support around access and occupancy.' },
      { title: 'Clear scope', text: 'You know what is and is not included.' },
    ],
    blocks: [
      { kind: 'cards', label: 'Typical work', h2: 'Practical external maintenance rather than open-ended grounds care', cards: [
        { h3: 'Cut-back and access', text: 'Defined shrub reduction, overgrowth control and access-route clearance where safe and appropriate.' },
        { h3: 'External upkeep', text: 'Minor repairs, preparation, cleaning and other bounded tasks around outbuildings and external features.' },
        { h3: 'Changeover and recovery work', text: 'One-off work to return a neglected area to an agreed manageable condition.' },
      ] },
      { kind: 'list', label: 'What affects the quotation', h2: 'Volume, access and disposal route matter', intro: 'Photographs can support an initial review, but dense growth, concealed waste, unsafe structures or uncertain boundaries may need a visit.', items: [
        'Area dimensions and current condition',
        'Vehicle access, parking and carrying distance',
        'Steps, narrow passages, height and neighbouring boundaries',
        'Whether waste is generated by NFNE or already present',
        'Season, weather, nesting wildlife and other site constraints',
      ] },
      { kind: 'text', label: 'Waste and exclusions', h2: 'Removal is included only when stated', text: 'Waste handling is confirmed in writing. Hazardous, contaminated, regulated, heavy or customer-owned clearance material may require separate assessment or a specialist route.' },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Outdoor labour and waste are scoped separately where that gives a clearer quotation.' },
    cta: { h2: 'Show us the outdoor area', text: 'Send current photographs, approximate dimensions, access information and the result you want. Avoid including people or neighbouring private areas where possible.' },
  },
  {
    slug: 'additional-services', run: 'upper', formValue: 'Other property support',
    nav: 'Additional Services',
    short: 'Assembly, defined minor plumbing support and property-preparation tasks that do not fit one trade page.',
    indexLink: 'View additional services',
    title: 'Additional Property Services | Newcastle & North East',
    description: 'Flexible help with defined property tasks, assembly, minor plumbing support and property preparation across Newcastle and the North East.',
    eyebrow: 'Additional services',
    h1: 'Additional property services in Newcastle and the North East',
    lead: 'Other suitable property tasks can be reviewed individually and accepted only where the requirement is clear, safe and within the approved service scope.',
    primary: { label: 'Tell us what is needed', href: '/about-us/contact-us?service=additional-services' },
    secondary: { label: 'View all services', href: '/services' },
    image: 'misc/outbuilding-door', imageAlt: 'Outbuilding door maintenance completed by Nifty Fixes North East',
    ticks: [],
    blocks: [
      { kind: 'cards', label: 'Common requests', h2: 'Useful add-on and stand-alone tasks', cards: [
        { h3: 'Furniture and fixture assembly', text: 'Flat-pack, shelving, fittings and similar items where the product, fixing surface and space are suitable.' },
        { h3: 'Appliance-related work', text: 'Installation or replacement where the connection, isolation, dimensions and manufacturer requirements are appropriate.' },
        { h3: 'Property preparation', text: 'Defined readiness, handover, snagging and small changeover task lists.' },
      ] },
      { kind: 'list', label: 'Before quoting', h2: 'Product details prevent avoidable surprises', intro: 'Provide model numbers, product links, dimensions and photographs of the intended location where relevant.', items: [
        'Exact item or model to be installed or assembled',
        'Condition and material of the fixing surface',
        'Existing connections, isolation and clearances',
        'Access, delivery, unpacking and waste requirements',
        'Whether another trade or manufacturer service is required',
      ] },
      { kind: 'text', label: 'When another route is needed', h2: 'Specialist work is identified rather than stretched into a general service', text: 'Gas, major electrical, drainage, structural, asbestos, specialist appliance, complex plumbing and other regulated or high-risk requirements may be excluded or referred.' },
    ],
    cta: { h2: 'Describe the exact task', text: 'Send the product link or model, postcode, photographs, dimensions and any deadline or access constraint. We will confirm whether the task is suitable.' },
  },
  {
    slug: 'commercial-maintenance', run: 'chimney', formValue: 'Commercial maintenance',
    nav: 'Commercial',
    short: 'One-off repairs, repeat maintenance support and small planned works for landlords, offices, shops and agents.',
    indexLink: 'View commercial maintenance',
    title: 'Commercial Property Maintenance | Newcastle & North East',
    description: 'Quick-turnaround one-off repairs, repeat maintenance support and small planned works for landlords, offices, shops, agents and small commercial premises across the North East.',
    eyebrow: 'Commercial maintenance',
    h1: 'Commercial property maintenance in Newcastle and the North East',
    lead: 'Clearly scoped one-off repairs, repeat support and small planned works for landlords, offices, shops, agents and modest property portfolios.',
    primary: { label: 'Discuss your requirements', href: '/about-us/contact-us?service=commercial-maintenance' },
    secondary: { label: 'View completed projects', href: '/portfolio' },
    ticks: [
      { title: 'Reactive support', text: 'A practical route for suitable day-to-day issues.' },
      { title: 'Planned works', text: 'Maintenance organised around the agreed programme.' },
      { title: 'Single contact', text: 'A clearer route through access, scope and updates.' },
      { title: 'Commercial focus', text: 'Support shaped around occupied and managed sites.' },
    ],
    blocks: [
      { kind: 'cards', label: 'Who this service is for', h2: 'A proportionate route for smaller premises and portfolios', intro: 'The service is designed for organisations that need reliable practical support but do not need a national facilities-management arrangement.', cards: [
        { h3: 'Independent and small landlords', text: 'Property repairs, changeover work and task lists across one or a small number of properties.' },
        { h3: 'Small offices and shops', text: 'Defined repairs and minor improvements planned around staff, customers and normal operations.' },
        { h3: 'Letting and managing agents', text: 'An organised contractor route for suitable instructions, access coordination and completion reporting.' },
      ] },
      { kind: 'list', label: 'Typical work', h2: 'Useful support for the everyday issues that interrupt a property', intro: 'The exact scope, competence boundary, access and materials are confirmed before work proceeds.', items: [
        'Reactive repairs and fault-led attendance for suitable property issues',
        'Minor joinery, door, lock, closer and hardware repairs',
        'Localised decoration, filling, making good and changeover touch-ups',
        'Suitable minor plumbing-related maintenance within confirmed competence',
        'Furniture, fixture and fitting repairs or replacement',
        'Appliance installation where the connection and technical scope are appropriate',
        'PAT testing for agreed portable-appliance inventories',
        'End-of-tenancy, office-change and small planned-maintenance task lists',
        'Photographic completion reporting and access coordination where agreed',
      ] },
      { kind: 'cards', label: 'Choose the right arrangement', h2: 'One-off work, repeat support or a small planned programme', cards: [
        { h3: 'One-off jobs', text: 'A bounded repair or task list, assessed from photographs, a site visit or a written brief as appropriate.' },
        { h3: 'Repeat maintenance support', text: 'A consistent route for suitable recurring instructions, with each job still separately authorised and scoped.' },
        { h3: 'Small planned works', text: 'Grouped or phased tasks arranged around access, occupancy, materials and an agreed programme.' },
      ] },
      { kind: 'list', label: 'Quick turnaround, responsibly described', h2: 'A clear next step without an unsupported response-time promise', intro: 'Small and well-defined jobs can often be reviewed and progressed efficiently. Attendance depends on scope, access, location, materials, existing commitments and any specialist requirement.', items: [
        'Send a concise task list and photographs where safe',
        'Identify site contact, access window and occupancy constraints',
        'Provide purchase-order or approval requirements at the outset',
        'Confirm whether completion photographs or a specific report format are needed',
      ] },
    ],
    pricing: { h2: 'See the current pricing approach', text: 'Commercial attendance and planned work are confirmed against the current guide and a written quotation where the requirement is defined.' },
    cta: { h2: 'Landlord or small-business maintenance enquiry', text: 'Send the premises type, location, task list, access constraints and preferred timing. We will confirm whether the work suits a one-off attendance, repeat support or a small planned quotation.' },
  },
];

export const pricingBlockLabel = 'Pricing & service guide';
export const pricingBlockLink = { label: 'View the Pricing & Service Guide', href: '/pricing' };

// /services/ index page
export const servicesIndex = {
  title: 'Property Maintenance Services | Newcastle & North East',
  description: 'Explore reactive repairs, planned maintenance, electrical support, PAT testing, CCTV and property services across Newcastle and the North East.',
  eyebrow: 'Property services',
  h1: 'Property maintenance services in Newcastle and the North East',
  lead: 'Choose the closest service or send the complete task list for review. We will confirm the appropriate scope, quotation route and next step.',
  primary: { label: 'Request a quotation', href: '/about-us/contact-us' },
  secondary: call,
  ticks: sharedTicks,
  groups: [
    { label: 'Repairs and small works', h2: 'Practical help for defined property issues', intro: 'These routes suit individual repairs, grouped task lists and smaller improvements where the requirement can be clearly bounded.', slugs: ['handyman-services', 'electrical-services', 'additional-services'] },
    { label: 'Landlord and business support', h2: 'Services organised around occupied and managed property', intro: 'Access, occupancy, records and disruption matter as much as the repair itself. These services are shaped around those practical requirements.', slugs: ['commercial-maintenance', 'pat-testing', 'cctv-installation'] },
    { label: 'Outside the building', h2: 'Access, upkeep and agreed clearance', intro: 'Outdoor work is reviewed around access, season, disposal route, property use and the exact extent of the requested task.', slugs: ['gardening'] },
  ],
  // names as they appear on the services index (two differ from the navigation)
  indexNames: { 'gardening': 'Outdoor Maintenance & Clearance', 'commercial-maintenance': 'Commercial Maintenance' } as Record<string, string>,
  workCard: { h3: 'Our completed work', text: 'Browse consistently presented project records and filter them by category.', link: { label: 'View projects', href: '/portfolio' } },
  reviews: { label: 'Customer evidence', h2: 'Verified feedback about the service', text: 'Genuine feedback is displayed with the wording and attribution preserved.' },
  cta: { h2: 'Send the full task list once', text: 'Include the property type, postcode, access constraints, timing and helpful photographs. We will identify the most suitable service and quotation route.' },
};

// Order used in the old navigation, and for the numbered list beside the mark.
export const serviceOrder = ['handyman-services', 'electrical-services', 'pat-testing', 'cctv-installation', 'gardening', 'additional-services', 'commercial-maintenance'];
export const orderedServices = serviceOrder.map((s) => services.find((x) => x.slug === s)!);

// The four service cards on the old homepage (short homepage wording).
export const homeServiceCards = [
  { h3: 'Commercial maintenance', text: 'Planned and reactive support for commercial and managed property.', link: 'Explore commercial maintenance', slug: 'commercial-maintenance' },
  { h3: 'PAT testing', text: 'Portable Appliance Testing with labels and practical reporting.', link: 'Explore PAT testing', slug: 'pat-testing' },
  { h3: 'Electrical services', text: 'Repairs, appliance installation and suitable minor electrical works.', link: 'Explore electrical services', slug: 'electrical-services' },
  { h3: 'Property repairs', text: 'From small fixes to general repairs that keep your property working well.', link: 'Explore property repairs', slug: 'handyman-services' },
];
