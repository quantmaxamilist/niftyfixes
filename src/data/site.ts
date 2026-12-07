// ─────────────────────────────────────────────────────────────────────────────
// ALL COPY IN THIS FILE IS VERBATIM FROM THE LIVE SITE (niftyfixesnortheast.co.uk,
// captured 25 November 2026). Nothing here is invented. Neutral UI microcopy
// ("View project", "Photo 3 of 12") lives in the components, not here.
// ─────────────────────────────────────────────────────────────────────────────

export const company = {
  name: 'Nifty Fixes North East',
  legalName: 'Nifty Fixes NE Ltd T/A Nifty Fixes North East',
  strapline: 'Professional property maintenance across Newcastle and the wider North East',
  footerLine: 'Professional, reliable property maintenance for homes, landlords, managed properties and businesses across the North East.',
  footerClose: 'Built around clear scope, professional standards and dependable delivery.',
  copyright: '© Nifty Fixes NE Ltd T/A Nifty Fixes North East. Company number 16397211. Registered in England & Wales.',
  companyNumber: '16397211',
  wasteCarrier: 'CBDU585506',
  landline: { label: 'Landline', display: '0191 810 8301', href: 'tel:+441918108301' },
  mobile: { label: 'Mobile', display: '07956 011 072', href: 'tel:+447956011072' },
  email: { label: 'Email', display: 'hello@niftyfixesne.co.uk', href: 'mailto:hello@niftyfixesne.co.uk' },
  estimatesEmail: { display: 'estimates@niftyfixesne.co.uk', href: 'mailto:estimates@niftyfixesne.co.uk' },
  registeredAddress: ['Collingwood Buildings', '38 Collingwood Street', 'Newcastle upon Tyne', 'NE1 1JF'],
  registeredAddressLine: 'Collingwood Buildings, 38 Collingwood Street, Newcastle upon Tyne, NE1 1JF',
  operationalBase: ['Armadillo Self Storage', '5 Industry Road', 'Newcastle upon Tyne', 'NE6 5XB'],
  areaServed: 'Newcastle upon Tyne, Gateshead, Durham, Northumberland and the wider North East',
  staffLogin: 'https://ops.niftyfixesne.co.uk/',
  myJobQuote: 'https://www.myjobquote.co.uk/t/nifty-fixes-ne-ltd',
  myBuilder: 'https://www.mybuilder.com/profile/nifty-fixes-ne-ltd',
  eaRegister: 'https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers',
  eaWidget: 'https://environment.data.gov.uk/public-register/waste-carriers-brokers/widget/CBDU585506',
};

// Old paths are kept exactly, so every existing link and search result still lands.
export const routes = {
  home: '/',
  services: '/services',
  pricing: '/pricing',
  portfolio: '/portfolio',
  reviews: '/reviews',
  about: '/about-us',
  contact: '/about-us/contact-us',
  warranty: '/warranty',
  payments: '/payments',
  niftyops: '/niftyops',
  jobAssistant: '/job-assistant',
};

export const nav = [
  { label: 'Services', href: '/services', children: true },
  { label: 'Commercial', href: '/services/commercial-maintenance' },
  { label: 'Our Work', href: '/portfolio' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About', href: '/about-us' },
];

export const footerExplore = [
  { label: 'Services', href: '/services' },
  { label: 'Pricing guide', href: '/pricing' },
  { label: 'Our Work', href: '/portfolio' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Workmanship Guarantee', href: '/warranty' },
  { label: 'Pay an invoice', href: '/payments' },
];
export const footerLegal = [
  { label: 'B2C Terms', href: '/b2c-terms-conditions' },
  { label: 'B2B Terms', href: '/b2b-terms-conditions' },
  { label: 'Website Terms', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cookie Policy', href: '/cookie-policy-uk' },
];

export const home = {
  title: 'Property Maintenance Newcastle | Nifty Fixes North East',
  description: 'Professional property maintenance for homeowners, landlords and businesses across Newcastle and the North East. Request a clear, practical quotation.',
  hero: {
    eyebrow: 'Property repairs, maintenance and small works',
    h1: 'Property maintenance, handled properly.',
    lead: 'Practical property repairs, maintenance and small works for homeowners, landlords and small businesses across Newcastle upon Tyne and the wider North East.',
    primary: { label: 'Tell us what you need', href: '/about-us/contact-us' },
    secondary: { label: 'View our services', href: '/services' },
    proof: [
      { title: '12-month workmanship guarantee', text: 'Quality you can count on, subject to terms.' },
      { title: 'Residential & commercial support', text: 'Trusted across homes and business property.' },
      { title: 'Clear communication', text: 'Useful updates when you need them.' },
    ],
  },
  area: {
    h2: 'Property maintenance in Newcastle, Gateshead and the North East',
    text: 'Nifty Fixes North East helps homeowners, landlords and small businesses with property repairs, handyman tasks, electrical minor works, PAT testing and CCTV support. We cover Newcastle upon Tyne, Gateshead, Durham, Northumberland and the wider North East, with the work and travel agreed before attendance.',
    linkA: { label: 'Send your postcode and task list for a quotation', href: '/about-us/contact-us' },
    linkB: { label: 'view our guide prices and travel information', href: '/pricing' },
    places: ['Newcastle upon Tyne', 'Gateshead', 'Durham', 'Northumberland'],
    photoAlt: 'Exterior property improvement work completed by Nifty Fixes North East',
  },
  services: {
    label: 'Services',
    h2: 'Property support with a clear route from enquiry to completion',
  },
  pat: {
    label: 'PAT testing',
    h2: 'Clear portable-appliance checks for landlords and small workplaces',
    text: 'Organised testing can help landlords, offices, small businesses, managed properties and furnished accommodation keep useful appliance records. The requirement and testing scope are agreed before attendance.',
    cards: [
      { h3: 'Suitable sites', text: 'Offices, furnished accommodation, managed properties, small shops and other defined workplaces.', link: { label: 'Explore PAT testing', href: '/services/pat-testing' } },
      { h3: 'Useful output', text: 'Accessible appliances can be tested, labelled and recorded to the agreed brief. Repairs or other observations are scoped separately.', link: { label: 'Discuss a testing requirement', href: '/about-us/contact-us?service=pat-testing' } },
    ],
  },
  process: {
    label: 'How it works',
    h2: 'Simple, straightforward, sorted.',
    steps: [
      { n: '01', h3: 'Get in touch', text: 'Tell us about the issue or job you need help with.' },
      { n: '02', h3: 'We take a look', text: 'We assess the job and advise the most suitable route.' },
      { n: '03', h3: 'We get it done', text: 'We carry out the agreed scope and provide the agreed updates.' },
      { n: '04', h3: 'Stay supported', text: 'We keep you updated and remain available if needed.' },
    ],
  },
  audiences: {
    label: 'Residential and commercial',
    text: 'One organised local team for practical repairs, small works, testing-led services and ongoing property support.',
    cards: [
      { h3: 'For homeowners and landlords', text: 'Respectful help with repair lists, installations, property preparation and the details that keep a property working well.', link: { label: 'Explore residential services', href: '/services/handyman-services' }, image: 'work/doors/after-1', alt: 'Completed front panelled door with a black satin finish.' },
      { h3: 'For small businesses and managed property', text: 'Clearly scoped one-off repairs, repeat support and small planned works with useful communication and completion evidence.', link: { label: 'Explore commercial support', href: '/services/commercial-maintenance' }, image: 'work/closer/after-3', alt: 'Close view of a silver door closer fitted near the top of a white panelled door.' },
    ],
  },
  work: {
    label: 'Recent work',
    h2: 'Genuine property maintenance photographs',
    text: 'A managed selection of completed Nifty Fixes North East work. Customer and exact address details are omitted.',
    // the two "recent work" items shown in the old homepage carousel
    items: [
      { image: 'misc/hob', alt: 'Replacement Cooker Hob Installation Service', caption: 'Completed replacement of a broken cooker hob with a new, fully installed unit ensuring safe and efficient kitchen use.' },
      { image: 'misc/batten-holder', alt: 'Replacement Batten Holder', caption: 'Replacement Batten Holder' },
    ],
  },
  reviews: {
    label: 'Customer experience',
    h2: 'Feedback from verified work',
    text: 'The feedback below is linked to completed work and shown with the customer’s original meaning preserved.',
  },
  guarantee: {
    label: 'Built around accountability',
    h2: 'A 12-month workmanship guarantee',
    text: 'Qualifying workmanship is covered by the published 12-month workmanship guarantee, subject to its scope and exclusions. Statutory rights are not affected.',
    link: { label: 'Read the guarantee', href: '/warranty' },
  },
};

// The closing band used across the site (wording varies by page on the old site; each page passes its own).
export const defaultCta = {
  h2: 'Tell us what the property needs',
  text: 'Send a short description, postcode and helpful photos. We will review the scope and explain the most suitable next step.',
};

// Forms: the old site posted to WordPress. Until a form backend is connected (set the endpoint URLs
// below, e.g. Formspree), sending opens the visitor's email app with the details filled in.
export const forms = { enquiryEndpoint: '', reviewEndpoint: '', enquiryTo: 'hello@niftyfixesne.co.uk' };

// Cookie choices wording, verbatim from the old site's consent tool. The old "Analytics and attribution"
// category (WooCommerce order attribution) is not carried over: this build sets no such cookies.
export const consent = {
  open: 'Cookie settings',
  h2: 'Manage cookie choices',
  intro: 'Optional choices are off unless you actively enable them. You can change or withdraw your choices at any time.',
  necessary: { h3: 'Strictly necessary', text: 'Required for security, core website operation, payment sessions you request and remembering your cookie choices. These cannot be switched off through this tool.', state: 'Always active' },
  external: { h3: 'Optional external content', text: 'Allows approved third-party content such as live MyJobQuote reviews and the Environment Agency registration panel. The website remains usable when this is refused.' },
  save: 'Save choices', reject: 'Reject optional',
  policy: { label: 'Read the Cookie Policy', href: '/cookie-policy-uk' },
};
