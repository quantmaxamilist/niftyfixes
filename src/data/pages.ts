// VERBATIM from the live site (captured 25 November 2026): pricing, reviews, about, contact,
// guarantee, payments, NiftyOps and Job Assistant pages. Nothing invented.

const call = { label: 'Call 0191 810 8301', href: 'tel:+441918108301' };
const quote = { label: 'Request a quote', href: '/about-us/contact-us' };

export const pricing = {
  title: 'Property Maintenance Pricing Guide | Nifty Fixes',
  description: 'View NFNE guide prices, travel, waste and quotation information for property maintenance and technical services across the North East.',
  eyebrow: 'Pricing & service guide',
  h1: 'Clear starting prices for property maintenance',
  lead: 'Use our current guide prices to help plan your work. Once we understand the property, scope and access, we will confirm the appropriate price or quotation.',
  primary: { label: 'View the service guide', href: '#pricing-guide' },
  secondary: { label: 'Request a quotation', href: '/about-us/contact-us' },
  how: {
    label: 'How pricing works', h2: 'The clearest route depends on the job',
    text: 'Our guide prices provide a useful starting point. The final price depends on the work required and the most suitable way to arrange it.',
    cards: [
      { h3: 'Attendance pricing', text: 'Useful for suitable repairs, diagnostics and task lists where the final scope cannot be fixed in advance.' },
      { h3: 'Fixed written quotation', text: 'Preferred for clearly defined repairs, grouped work, installations and larger or awkward jobs.' },
      { h3: 'Planned arrangements', text: 'Commercial portfolios, recurring visits and multi-site work are quoted to the agreed programme.' },
    ],
    note: 'Guide pricing: final pricing can depend on scope, access, materials, parking, travel, waste, testing, certification, specialist equipment, hidden defects, urgency, out-of-hours requirements and agreed variations. A written quotation, accepted estimate, contract or account arrangement takes precedence.',
  },
  colService: 'Service', colPrice: 'Guide price',
  tables: [
    {
      id: 'standard', label: 'Property maintenance', h2: 'Standard maintenance rates',
      text: 'Guide prices for suitable pre-booked standard maintenance.',
      rows: [
        ['Call-out up to 30 minutes', '£54'], ['First hour', '£72'], ['Additional consecutive hour', '£66'],
        ['Half day — up to 4 hours', '£264'], ['Full day — up to 7 hours', '£456'],
      ],
      note: 'Suitable for standard pre-booked property maintenance. Materials, parking, travel beyond the included allowance, waste and variations are separate where applicable.',
    },
    {
      id: 'technical', label: 'Technical & commercial', h2: 'Specialist and diagnostic rates',
      text: 'Guide prices for technical, diagnostic, complex and appropriate commercial attendance.',
      rows: [
        ['Call-out up to 30 minutes', '£66'], ['First hour', '£84'], ['Additional consecutive hour', '£75'],
        ['Half day — up to 4 hours', '£300'], ['Full day — up to 7 hours', '£492'],
      ],
      note: 'Suitable for appropriate technical, diagnostic or complex attendance. Testing, certification, materials, specialist equipment and variations are separate where applicable.',
    },
  ],
  travel: {
    label: 'Travel', h2: 'A local included allowance with a clear mileage basis',
    text: 'Travel from the operational base at NE6 5XB includes up to 5 outbound miles and 5 return miles. Beyond those allowances, £0.45 per chargeable mile applies. Parking, tolls, permits and special journeys may be charged where applicable and will be identified where practical.',
    base: 'NE6 5XB', includedMiles: 5, perMile: '£0.45',
  },
  quoted: {
    label: 'Quoted services & materials', h2: 'Prices based on the confirmed scope',
    text: 'PAT testing, CCTV installations, materials, waste removal, specialist equipment and third-party costs are quoted once the scope, quantities and access requirements are known.',
    cards: [
      { h3: 'PAT testing', text: 'Priced to appliance quantities, types, accessibility, reporting needs and site conditions.' },
      { h3: 'CCTV and technical installations', text: 'Survey or scope review followed by a fixed written quotation.' },
      { h3: 'Materials and waste', text: 'Shown separately where applicable and based on the confirmed job requirements.' },
    ],
  },
  vat: {
    label: 'VAT & terms', h2: 'Commercial details kept clear',
    // "B2C" and "B2B terms" are links in the original sentence
    before: 'No VAT is currently charged. The applicable written quotation, accepted estimate, contract, account arrangement and ',
    b2c: { label: 'B2C', href: '/b2c-terms-conditions' }, mid: ' or ', b2b: { label: 'B2B terms', href: '/b2b-terms-conditions' },
    after: ' take precedence over this general guide.',
  },
  cta: { h2: 'Tell us what the property needs', text: 'Send a short description, postcode and helpful photos. We will review the scope and explain the most suitable pricing route.' },
};

export const reviewsPage = {
  title: 'Customer Reviews | Nifty Fixes North East',
  description: 'Read genuine verified customer reviews, visit NFNE external review profiles or submit feedback privately for verification.',
  eyebrow: 'Customer reviews',
  h1: 'Genuine feedback from completed work',
  lead: 'Read verified feedback from customers across residential, commercial and managed-property work.',
  primary: { label: 'Request a quotation', href: '/about-us/contact-us' },
  secondary: { label: 'Leave a review', href: '#review-form' },
  form: {
    toggle: { title: 'Leave a review', text: 'Share feedback about completed work', open: 'Open form' },
    intro: 'Use the private verification fields to help us match your feedback to a genuine customer or job record. Nothing is published automatically.',
    name: { label: 'Public display name', placeholder: 'For example, Alex R.', help: 'Use the name or initials you are comfortable having displayed if the review is approved.' },
    email: { label: 'Email used for the job', help: 'Used privately for verification and never displayed with the review.' },
    reference: { label: 'Invoice, quotation or job reference', help: 'Used privately to match the feedback to completed work.' },
    service: { label: 'Service', empty: 'Select if applicable' },
    rating: { label: 'Overall rating', empty: 'Select a rating', options: ['5 — Excellent', '4 — Very good', '3 — Good', '2 — Fair', '1 — Poor'] },
    text: { label: 'Your review', help: 'Please avoid property addresses, access details, names of occupants or other unnecessary personal information.' },
    consentBefore: 'I confirm this feedback reflects my genuine experience, is not fake or misleading, and complies with the ',
    consentRules: { label: 'customer review rules', href: '/terms#reviews' },
    consentMid: '. I understand that the display name, rating, selected service and review may be published after verification. My email and job reference remain private and pending submissions are retained for up to 90 days. See the ',
    consentPrivacy: { label: 'Privacy Policy', href: '/privacy' },
    consentAfter: '.',
    submit: 'Submit review for verification',
  },
  list: { label: 'Verified customer feedback', h2: 'What customers say about working with Nifty Fixes North East', text: 'These reviews are published only after the customer or completed-job record has been checked. Private verification details are never displayed.' },
  mjq: {
    label: 'Live MyJobQuote reviews', h2: 'Independent feedback, supplied directly by MyJobQuote',
    text: 'Current reviews are retrieved from MyJobQuote after optional external-content consent. MyJobQuote controls verification, wording, attribution, ratings and review totals.',
    kicker: 'Independent trade platform',
    panel: 'Read recent customer experiences in the platform’s own words. NFNE cannot edit the live review text or rating.',
    profile: { label: 'View the full MyJobQuote profile', href: 'https://www.myjobquote.co.uk/t/nifty-fixes-ne-ltd' },
    consent: ['Live MyJobQuote reviews require optional external-content permission.', 'You can enable that category through Cookie settings, or open the NFNE profile directly.'],
    read: { label: 'Read reviews on MyJobQuote', href: 'https://www.myjobquote.co.uk/t/nifty-fixes-ne-ltd' },
    noteBefore: 'The live panel is supplied directly by MyJobQuote only after Optional external content is allowed. MyJobQuote controls its verification, wording, rating, review total and provider technologies. The private NFNE review form remains separate. ',
    notePrivacy: { label: 'Read MyJobQuote’s privacy policy', href: 'https://www.myjobquote.co.uk/privacy-policy' },
    noteAfter: '.',
  },
  myBuilder: {
    label: 'Other independent profile', h2: 'Check feedback on MyBuilder',
    text: 'This link opens the current NFNE profile. Ratings and review counts remain controlled by MyBuilder and are not reproduced as fixed website claims.',
    h3: 'MyBuilder', card: 'Read customer feedback on the Nifty Fixes NE Ltd MyBuilder profile.',
    link: { label: 'Visit MyBuilder', href: 'https://www.mybuilder.com/profile/nifty-fixes-ne-ltd' },
  },
  standard: { label: 'Review standard', h2: 'Accurate, permission-aware publishing', text: 'Website submissions remain Pending until the job or customer record is checked and publication is approved. Private email and job-reference details are removed when a review is published.' },
  cta: { h2: 'Need help with your property?', text: 'Tell us what needs attention and we will review the scope, explain the most suitable next step and confirm the quotation route.' },
};

export const about = {
  title: 'About Nifty Fixes North East | Property Maintenance',
  description: 'Meet Mike Kidd TMIET and learn how Nifty Fixes North East delivers organised, accountable property maintenance across the North East.',
  eyebrow: 'About Nifty Fixes',
  h1: 'Local, accountable property support',
  lead: 'Nifty Fixes North East provides organised repairs, maintenance, testing-led services and small works for homes, landlords and businesses across Newcastle and the wider North East.',
  primary: { label: 'About our approach', href: '#approach' },
  secondary: { label: 'View completed projects', href: '/portfolio' },
  person: {
    label: 'The person behind the business', h2: 'Mike Kidd TMIET — Director',
    text: 'Mike leads Nifty Fixes North East with a practical, service-led approach and is responsible for communication, organised delivery and the company standard from first enquiry through to completion.',
    cards: [
      { h3: 'Clear communication', text: 'The requirement, access, timing and next step are explained in plain language.' },
      { h3: 'Structured delivery', text: 'Scope, changes, useful records and completion information are handled consistently.' },
      { h3: 'Accountability', text: 'Qualifying workmanship is supported by the published 12-month guarantee.' },
    ],
  },
  approach: {
    label: 'How we work', h2: 'Organised support around the property and the people using it',
    items: [
      'A clear route from enquiry to attendance, review or written quotation',
      'Tenant, occupier and access coordination where agreed',
      'Useful progress updates and completion information',
      'Reporting, labels, test records or certification where applicable to the agreed scope',
      'Variations, materials, travel and waste identified separately where relevant',
    ],
  },
  who: {
    label: 'Who we support', h2: 'Residential, commercial and managed property',
    cards: [
      { h3: 'Homeowners and landlords', text: 'Professional help with repairs, small works, property preparation and ongoing maintenance.' },
      { h3: 'Letting agents and property managers', text: 'An organised point of contact for access, task lists, updates and practical completion records.' },
      { h3: 'Businesses and managed sites', text: 'Suitable planned and reactive support shaped around occupancy, priority and site requirements.' },
    ],
  },
  quals: {
    label: 'Qualifications and registrations', h2: 'Relevant evidence, presented clearly',
    text: 'The supplied City & Guilds Level 3 Qualified colour mark is displayed without altering the artwork. The Environment Agency panel provides current waste-carrier registration information directly from the public register when optional external content is permitted.',
    cg: { h3: 'City & Guilds Level 3 Qualified', alt: 'City and Guilds Level 3 Qualified', text: 'The supplied colour qualification mark is displayed without alteration. It relates to relevant City & Guilds Level 3 qualifications and does not make Nifty Fixes North East a City & Guilds approved training centre.' },
    ea: {
      h3: 'Environment Agency waste registration',
      consent: 'The live Environment Agency registration panel is optional external content and is not loaded until your cookie choices permit it.',
      check: { label: 'Check registration CBDU585506 directly on the Environment Agency public register', href: 'https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers' },
      open: { label: 'Open the official Environment Agency register', href: 'https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers' },
      after: ' The live panel shows the current public-register details when optional external content is allowed.',
    },
  },
  details: {
    label: 'Business details', h2: 'Nifty Fixes NE Ltd T/A Nifty Fixes North East',
    registered: { h3: 'Registered and trading address', lines: ['Collingwood Buildings', '38 Collingwood Street', 'Newcastle upon Tyne', 'NE1 1JF'] },
    base: { h3: 'Operational and travel base', lines: ['Armadillo Self Storage', '5 Industry Road', 'Newcastle upon Tyne', 'NE6 5XB'] },
    company: { h3: 'Company details', lines: ['Company number: 16397211', 'Registered in England and Wales', 'Waste carrier registration: CBDU585506'] },
    linkA: { label: 'Read verified customer reviews', href: '/reviews' }, mid: ' or ', linkB: { label: 'browse completed projects', href: '/portfolio' },
  },
  cta: { h2: 'Tell us what the property needs', text: 'Send a short description, postcode and helpful photos. We will review the scope and explain the most suitable next step.' },
};

export const contact = {
  title: 'Contact Nifty Fixes North East | Request a Quote',
  description: 'Contact Nifty Fixes North East for residential, landlord, commercial or managed-property maintenance across Newcastle and the North East.',
  eyebrow: 'Get in touch',
  h1: 'Tell us what the property needs',
  lead: 'Send a short description, the broad location and any helpful photographs so the requirement can be reviewed and the appropriate next step confirmed.',
  primary: { label: 'Start your enquiry', href: '#enquiry-form' },
  secondary: call,
  ticks: [
    { title: 'Clear scope', text: 'We confirm the requirement and next step.' },
    { title: 'Professional delivery', text: 'Organised, respectful property support.' },
    { title: 'Useful updates', text: 'Clear communication as the work progresses.' },
    { title: 'Local support', text: 'Based in Newcastle and serving the wider region.' },
  ],
  before: {
    label: 'Before you send', h2: 'The right details help us respond efficiently',
    cards: [
      { h3: 'Property and access', text: 'Postcode, property type, occupancy and any access or parking constraints.' },
      { h3: 'Scope and timing', text: 'A clear task list, urgency, known measurements and preferred timing.' },
      { h3: 'Helpful evidence', text: 'Photographs of the issue and relevant equipment labels where safe to provide.' },
    ],
  },
  routes: {
    label: 'Contact routes', h2: 'Use the route that suits the requirement',
    general: { h3: 'Telephone and general enquiries' },
    quotes: { h3: 'Quotes and estimates', text: 'For defined work, portfolios and written quotation requests.' },
  },
  form: {
    label: 'Secure enquiry form', h2: 'Share the job details',
    fields: {
      first: 'First name', last: 'Last name', company: 'Company', customerType: 'Customer type', email: 'Email', phone: 'Phone',
      phoneHelp: 'Enter a valid telephone number, including the area code.',
      postcode: 'Property postcode', service: 'Service required', timing: 'Timing', method: 'Preferred contact method',
      description: 'Describe the issue or work required', photos: 'Helpful photos',
      photosHelp: 'Optional. Up to 3 files, 5 MB each. JPG, PNG or WebP only. Do not upload access codes, identity documents or payment information.',
    },
    selectOne: 'Select one', selectService: 'Select a service',
    customerTypes: ['Homeowner', 'Landlord or letting agent', 'Commercial or property manager', 'Other'],
    services: ['Property maintenance and small works', 'Commercial maintenance', 'Electrical services', 'PAT testing', 'CCTV installation or support', 'Outdoor maintenance and clearance', 'Other property support'],
    timings: ['Planned work', 'Quotation required', 'Reactive repair', 'Urgent — subject to availability'],
    methods: ['Phone or email', 'Phone', 'Email'],
    privacyBefore: 'I understand that my details will be used to respond to this enquiry and retained for up to 90 days. See the ',
    privacyLink: { label: 'Privacy Policy', href: '/privacy' }, privacyAfter: '.',
    submit: 'Send enquiry',
  },
};

export const warranty = {
  title: '12-Month Workmanship Guarantee | Nifty Fixes',
  description: 'Choose property maintenance with a clear 12-month workmanship guarantee, published review process, practical exclusions and statutory rights protected.',
  eyebrow: 'Workmanship guarantee',
  h1: 'A clear 12-month promise behind our workmanship',
  lead: 'Qualifying workmanship carried out by Nifty Fixes North East is supported for 12 months from practical completion, subject to the published scope, exclusions and statutory rights.',
  primary: { label: 'Read the guarantee', href: '#guarantee-coverage' },
  secondary: { label: 'Contact us', href: '/about-us/contact-us' },
  confidence: {
    label: 'Confidence after completion', h2: 'Accountability is part of the service',
    text: 'The guarantee is designed to give homeowners, landlords, agents and commercial clients a clear route if there is a genuine concern about how agreed work was carried out.',
    cards: [
      { h3: 'Support beyond handover', text: 'We remain available after completion rather than treating the final invoice as the end of the relationship.' },
      { h3: 'A clear review route', text: 'The information we need, the assessment process and the possible outcomes are explained below.' },
      { h3: 'Residential and commercial', text: 'The published workmanship route supports qualifying work for private, landlord, managed-property and business clients.' },
    ],
  },
  covered: {
    label: 'What is covered', h2: 'Qualifying workmanship within the agreed scope',
    text: 'The guarantee relates to the standard of workmanship carried out by Nifty Fixes North East. It normally runs for 12 months from practical completion of the relevant work unless a different period is confirmed in writing.',
    items: [
      'Workmanship carried out by us within the accepted quotation, estimate, job instruction or agreed variation',
      'A defect or failure shown, on reasonable assessment, to have been caused by how the agreed work was prepared, fitted, adjusted, applied or completed',
      'A fair review of concerns notified during the applicable guarantee period',
      'Where the guarantee applies, correction or repeat performance of the affected workmanship without a charge for that covered remedial work',
      'Clear communication about evidence, access, inspection and the proposed next step',
    ],
  },
  examples: {
    label: 'Practical examples', h2: 'The type of concern the guarantee may address',
    text: 'Each concern is assessed against the agreed scope, site conditions and evidence. These examples are illustrative rather than automatic acceptance of a claim.',
    cards: [
      { h3: 'Fixing or fitment', text: 'A fitting works loose because it was not installed or secured appropriately for the confirmed application.' },
      { h3: 'Preparation or application', text: 'A local finish, seal or joint fails because the agreed surface preparation or application was not carried out correctly.' },
      { h3: 'Adjustment or alignment', text: 'An item installed by us needs correction because it was not set, aligned or adjusted correctly at completion.' },
      { h3: 'Agreed finish', text: 'Completed workmanship does not reasonably match the confirmed scope or the standard that was expressly agreed.' },
    ],
  },
  products: {
    label: 'Products and materials', h2: 'Workmanship and product performance are considered separately',
    text: 'A product fault is not automatically a workmanship fault, but a manufacturer warranty does not remove any rights a customer may have against us where we supplied the goods.',
    cards: [
      { h3: 'Materials supplied by us', text: 'Manufacturer or supplier warranties may apply. We will explain the practical route while preserving any rights that apply to the supply of goods.' },
      { h3: 'Customer-supplied items', text: 'Product selection, suitability, compatibility and manufacturing defects are normally outside the workmanship guarantee where the item was specified and supplied by the customer, unless we expressly agreed to assess suitability or the issue was caused by a failure to exercise reasonable care and skill. Our installation workmanship can still be reviewed.' },
      { h3: 'Consumables and wear items', text: 'Normal deterioration, routine replacement and expected wear are not workmanship defects unless the issue was caused by covered workmanship.' },
    ],
  },
  excluded: {
    label: 'What is not normally covered', h2: 'Clear exclusions keep the guarantee fair and workable',
    text: 'The guarantee does not make us responsible for faults outside our workmanship or beyond the agreed job scope. Exclusions are applied subject to the contract and any statutory rights that cannot lawfully be limited.',
    items: [
      'Misuse, accidental damage, neglect, overloading, lack of reasonable maintenance or failure to follow care and operating instructions',
      'Normal wear and tear, consumable items, cosmetic ageing or deterioration expected from ordinary use',
      'Third-party alteration, repair, interference or damage after our work, except reasonable urgent action needed to protect people or prevent further loss',
      'Defective, unsuitable or incompatible products and materials where the problem is not caused by our workmanship',
      'Hidden, latent or pre-existing defects, including unsuitable substrates, structural movement, damp, water ingress, decay, pests or other underlying property conditions',
      'Weather, environmental conditions, building movement or events outside our reasonable control',
      'Work, areas or outcomes not included in the accepted scope, or a separate fault that happens to affect the same area',
      'A change of mind or preference where the completed work reasonably matches the agreed scope',
    ],
    note: 'Before arranging third-party work: please give us a reasonable opportunity to inspect and review the concern. Where urgent safety or damage-limitation action is necessary, take reasonable steps, keep photographs and records, and notify us as soon as practical.',
  },
  review: {
    label: 'How the review works', h2: 'A straightforward route from report to outcome',
    text: 'Prompt, useful information helps us distinguish a workmanship issue from a product fault, hidden defect, maintenance requirement or unrelated problem.',
    steps: [
      { h3: '1. Tell us', text: 'Provide the property address, job or invoice reference, completion date, issue description and clear photographs or video where safe.' },
      { h3: '2. Initial review', text: 'We check the agreed scope, job records and evidence, then explain whether an inspection or further information is needed.' },
      { h3: '3. Inspect if required', text: 'We arrange reasonable access to assess the concern and identify whether it relates to covered workmanship.' },
      { h3: '4. Confirm the route', text: 'We explain the outcome and, where covered, arrange appropriate correction or repeat performance within a reasonable time.' },
    ],
  },
  outcomes: {
    label: 'Possible outcomes', h2: 'Covered and non-covered issues are handled transparently',
    cards: [
      { h3: 'Where the guarantee applies', text: 'We will normally correct or re-perform the affected workmanship at no charge for the covered remedial work, at a reasonable time and with disruption kept proportionate.' },
      { h3: 'Where it does not apply', text: 'We will explain the reason. If further investigation, materials or separate repairs may help, these can be quoted and agreed before additional chargeable work proceeds.' },
    ],
  },
  rights: {
    label: 'Your rights and agreed terms', h2: 'The guarantee adds confidence; it does not replace legal rights',
    text: 'Services supplied to consumers must be carried out with reasonable care and skill. This published guarantee is additional to rights and remedies that cannot lawfully be excluded or restricted.',
    before: 'Nothing on this page affects statutory rights. The accepted quotation, estimate, contract, written variation and applicable ',
    b2c: { label: 'B2C terms', href: '/b2c-terms-conditions' }, mid: ' or ', b2b: { label: 'B2B terms', href: '/b2b-terms-conditions' },
    after: ' remain part of the agreement and may contain job-specific wording. Where there is any conflict, mandatory legal rights continue to apply.',
  },
  raise: {
    label: 'Raise a workmanship concern', h2: 'Contact us directly with the supporting details',
    text: 'Use either telephone number for initial help, or email the job information and photographs so the concern can be reviewed against the work record.',
    tel: { h3: 'Telephone' },
    mail: { h3: 'Email or secure form', href: 'mailto:hello@niftyfixesne.co.uk?subject=Workmanship%20guarantee%20concern', form: { label: 'Send the details through the enquiry form', href: '/about-us/contact-us' } },
  },
  cta: { h2: 'Choose property maintenance with clear accountability', text: 'Tell us what the property needs. We will review the scope, explain the quotation route and confirm the workmanship support that applies.' },
};

export const payments = {
  title: 'Pay an Invoice | Nifty Fixes North East',
  description: 'Pay an NFNE consumer invoice using a secure personal link, with eligible card, Klarna or PayPal options determined at checkout.',
  eyebrow: 'Payments',
  h1: 'Pay an invoice through a secure personal link',
  lead: 'Use only the personal payment link issued for the exact invoice reference and amount. Available payment methods and any eligibility decision are controlled by the selected provider.',
  primary: { label: 'Payment help', href: 'mailto:hello@niftyfixesne.co.uk?subject=Invoice%20payment%20help' },
  intro: { label: 'Invoice payments', h2: 'A controlled route from invoice to confirmation', text: 'Use only the personal payment link issued for the exact invoice reference and amount.' },
  secure: {
    label: 'Secure consumer invoice payment', h2: 'Use the personal link issued for your invoice',
    text: 'Your payment email contains a secure link tied to the correct invoice reference and amount. The amount cannot be changed at checkout, helping us reconcile the payment accurately.',
    steps: [
      { n: '01', h3: 'Open your link', text: 'Check that the invoice reference, customer details and total match the invoice you received.' },
      { n: '02', h3: 'Choose an available option', text: 'Eligible consumer customers may be shown Klarna through Stripe or an eligible PayPal Pay Later option.' },
      { n: '03', h3: 'Receive confirmation', text: 'The payment provider confirms the result and Nifty Fixes records the transaction against the invoice.' },
    ],
    providers: [
      { h3: 'Klarna through Stripe', text: 'May be displayed for an eligible UK consumer and transaction. Klarna makes the credit decision and provides the applicable terms.' },
      { h3: 'PayPal Pay Later', text: 'PayPal determines whether an eligible Pay Later or credit option is available to the customer at checkout.' },
    ],
  },
  important: {
    h3: 'Important information',
    items: [
      'Flexible payment options are subject to provider eligibility, approval and terms and are not guaranteed.',
      'Nifty Fixes NE Ltd does not provide credit or make lending decisions.',
      'Klarna through Stripe is not available for B2B or commercial invoices.',
      'Your quotation, contract, invoice and applicable customer terms remain controlling.',
      'Never send card details or PayPal credentials through the website enquiry form or by email.',
    ],
  },
  support: {
    label: 'Payment support', h3: 'Need your secure link resent?',
    text: 'Contact us from the email address connected with the invoice and include the invoice reference only. Do not include payment-card information.',
    link: { label: 'Request a payment link', href: 'mailto:hello@niftyfixesne.co.uk?subject=Invoice%20payment%20link%20request&body=Please%20resend%20my%20secure%20invoice%20payment%20link.Invoice%20reference:%20' },
  },
};

export const niftyops = {
  title: 'NiftyOps — Staff Operations Platform – Nifty Fixes North East',
  description: 'NiftyOps — Staff Operations Platform Authorised staff use only. NiftyOps is the internal operations application of Nifty Fixes NE Ltd, trading as Nifty Fixes North East. It appears',
  h1: 'NiftyOps — Staff Operations Platform',
  intro: [
    'Authorised staff use only. NiftyOps is the internal operations application of Nifty Fixes NE Ltd, trading as Nifty Fixes North East. It appears as NiftyFixes CRM when connecting a Google account.',
    'Our team uses NiftyOps to manage enquiries, estimates, jobs, pre-work site visits, appointments and related business records. It brings work planning and scheduling together so staff can organise visits and keep job information up to date. Customers and members of the public do not need a staff account.',
  ],
  signIn: { label: 'Sign in to NiftyOps', href: 'https://ops.niftyfixesne.co.uk/' },
  signInNote: 'Signing in opens the staff application. Access to operational records requires an authorised NiftyOps account.',
  google: {
    h2: 'How NiftyOps uses Google services',
    text: 'Authorised staff can optionally connect a Google account and select a business calendar. Google account information identifies the connection within NiftyOps. The Google Calendar connection helps the team plan work alongside existing calendar commitments.',
    items: [
      'List the connected account’s calendars so staff can choose a calendar for scheduling.',
      'Read events from the selected calendar and display event titles, times and locations in the staff schedule.',
      'Create and update calendar events for NiftyOps jobs and appointments, including their title, time, location and work details.',
      'Remove linked calendar events when the associated NiftyOps booking is cancelled.',
    ],
    after: 'Calendar information can be visible to authorised NiftyOps staff through the shared schedule. Staff should select a calendar appropriate for business scheduling.',
  },
  manage: { h2: 'Managing your Google connection', text: 'The connection can be disconnected in NiftyOps. You can also review and revoke the application’s access in your Google Account’s third-party connections settings. Disconnecting stops future synchronisation; it does not itself delete existing business records or calendar events.' },
  support: {
    h2: 'Privacy and support',
    before: 'Read our ', privacy: { label: 'Privacy Policy', href: '/privacy' }, after: ' for information about how Nifty Fixes North East handles personal data and how to exercise your rights.',
    helpBefore: 'For help with NiftyOps or its Google Calendar connection, contact ', email: { label: 'niftyfixesne@gmail.com', href: 'mailto:niftyfixesne@gmail.com' }, helpAfter: '.',
  },
};

export const jobAssistant = {
  title: 'Job Assistant | Nifty Fixes North East',
  description: 'Use the NFNE Job Assistant to describe the property work, review any supported preliminary estimate and send the request for human review.',
  eyebrow: 'Job Assistant',
  h1: 'Tell us what the property needs',
  lead: 'The guided assistant helps organise the work details and explain the likely next step. Any supported preliminary estimate remains subject to human review and is not a quotation or booking.',
  primary: { label: 'Start the Job Assistant', href: '#job-assistant' },
  secondary: { label: 'Contact us instead', href: '/about-us/contact-us' },
};

export const notFound = {
  eyebrow: 'Page not found', h1: 'That page has moved.',
  text: 'Try the search below, return home, or contact us if you were looking for a particular service.',
  home: { label: 'Return home', href: '/' }, contact: { label: 'Contact us', href: '/about-us/contact-us' },
};

export const shared = { call, quote };
