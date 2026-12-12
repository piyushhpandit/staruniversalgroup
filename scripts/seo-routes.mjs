export const SITE_URL = 'https://staruniversalgroup.in';

/**
 * Static routes used for sitemap + GitHub Pages prerender (200 OK HTML).
 * Keep titles/descriptions aligned with `src/App.tsx` SeoShell props.
 */
export const SEO_ROUTES = [
  {
    path: '/',
    title: 'Star Universal Group | Events, Travel, Foundation & School',
    description:
      'Star Universal Group offers event planning in Bihar, tour & travel services for India and Nepal, foundation work supporting communities, and Champaran Heritage School in East Champaran.',
    sitemap: true,
  },
  {
    path: '/events',
    title: 'Event Management Company in Bihar | Star Universal Group',
    description:
      'Star Universal Group plans weddings, corporate events, and celebrations across Bihar with premium décor, trusted vendors, and seamless on-ground coordination.',
    sitemap: true,
  },
  {
    path: '/foundation',
    title: 'Foundation Working in Bihar | Star Universal Group',
    description:
      'Star Universal Foundation supports community initiatives in Bihar—education, healthcare and social impact programs. Learn about our work and how to contribute.',
    sitemap: true,
  },
  {
    path: '/school',
    title: 'Champaran Heritage School | Laukariya, East Champaran | Star Universal',
    description:
      'Champaran Heritage School in Laukariya, East Champaran — Nursery to 10th. Free admission for 2027–2028 starts January 2027. Run by Star Universal Foundation, Delhi.',
    sitemap: true,
  },
  {
    path: '/travel',
    title: 'Tour & Travel Services in India | Nepal Tour Packages | Star Universal',
    description:
      'Book curated tour packages for India and Nepal with Star Universal—reliable planning, clear itineraries, and helpful support from start to finish.',
    sitemap: true,
  },
  {
    path: '/events/bihar',
    title: 'Event Management Company in Bihar | Star Universal Group',
    description:
      'Looking for an event company in Bihar? Star Universal Group delivers weddings and events across Bihar with trusted vendors, premium décor, and professional on-ground coordination.',
    sitemap: true,
  },
  {
    path: '/events/patna',
    title: 'Event Management Company in Patna, Bihar | Star Universal Group',
    description:
      'Event management in Patna for weddings, receptions, corporate events and private functions. Get a clear plan, transparent budget, and seamless execution.',
    sitemap: true,
  },
  {
    path: '/events/wedding-planner-patna',
    title: 'Best Wedding Planner in Patna, Bihar | Star Universal Group',
    description:
      'Looking for the best wedding planner in Patna? Star Universal Group plans elegant, on-budget weddings with trusted local vendors, seamless coordination, and premium décor across Patna & Bihar.',
    sitemap: true,
  },
  {
    path: '/aboutus',
    title: 'About Star Universal Events | Event Planning in Bihar',
    description:
      'Learn about Star Universal Group’s events team, our planning process, and how we deliver weddings and events across Bihar.',
    sitemap: true,
  },
  {
    path: '/eventclients',
    title: 'Event Clients & Work | Star Universal Group',
    description:
      'See our event clients and highlights from weddings, corporate events, and celebrations delivered by Star Universal Group.',
    sitemap: true,
  },
  {
    path: '/eventimages',
    title: 'Event Gallery | Weddings & Corporate Events | Star Universal Group',
    description:
      'Browse our event gallery—wedding décor, corporate setups, and celebration highlights delivered by Star Universal Group.',
    sitemap: true,
  },
  {
    path: '/travel/nepal',
    title: 'Nepal Tour Packages | Tour & Travel Services | Star Universal',
    description:
      'Explore Nepal with curated tour packages—Kathmandu, Pokhara, Lumbini and more. Get itinerary support and transparent planning with Star Universal.',
    sitemap: true,
  },
  {
    path: '/travel/india',
    title: 'India Tour Packages | Tour & Travel Services in India | Star Universal',
    description:
      'Book India tour packages—Golden Triangle, Rajasthan, Kerala, Goa, Ladakh and more. Clear itineraries and reliable coordination with Star Universal.',
    sitemap: true,
  },
  {
    path: '/india',
    title: 'India Tour Packages | Star Universal',
    description: 'Explore India tour packages with Star Universal. Preferred URL: /travel/india',
    canonicalPath: '/travel/india',
    sitemap: true,
  },
  {
    path: '/nepal',
    title: 'Nepal Tour Packages | Star Universal',
    description: 'Explore Nepal tour packages with Star Universal. Preferred URL: /travel/nepal',
    canonicalPath: '/travel/nepal',
    sitemap: true,
  },
  {
    path: '/buddhacircuit',
    title: 'Buddha Circuit Tour Packages | Star Universal',
    description: 'Buddha Circuit tour packages covering key Buddhist sites. Plan your journey with Star Universal.',
    sitemap: true,
  },
  {
    path: '/holidaypackage',
    title: 'Holiday Tour Packages | Star Universal',
    description:
      'Holiday tour packages across India and nearby destinations. Get a clear itinerary and support from Star Universal.',
    sitemap: true,
  },
  {
    path: '/donations',
    title: 'Donations | Star Universal Foundation',
    description: 'Support Star Universal Foundation initiatives. Learn donation details and how contributions are used.',
    sitemap: true,
  },
  {
    path: '/foundationaboutus',
    title: 'About Our Foundation | Star Universal Foundation',
    description: 'Learn about Star Universal Foundation’s mission, focus areas and impact in Bihar.',
    sitemap: true,
  },
  {
    path: '/foundationgallery',
    title: 'Foundation Gallery | Star Universal Foundation',
    description: 'Explore photos and highlights from Star Universal Foundation’s work in Bihar.',
    sitemap: true,
  },
  {
    path: '/schoolaboutus',
    title: 'About Champaran Heritage School | East Champaran',
    description:
      'Learn about Champaran Heritage School in Laukariya — mission, values, and a new campus run by Star Universal Foundation, Delhi.',
    sitemap: true,
  },
  {
    path: '/contact-event',
    title: 'Contact Events Team | Star Universal Group',
    description: 'Contact Star Universal Group for wedding planning and event management inquiries in Bihar.',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/contact-foundation',
    title: 'Contact Foundation | Star Universal Foundation',
    description: 'Get in touch with Star Universal Foundation for partnerships, support, and inquiries.',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/contact-travel',
    title: 'Contact Travel Team | Star Universal',
    description: 'Contact Star Universal for tour packages and travel planning for India and Nepal.',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/contact-school',
    title: 'Contact Champaran Heritage School | Admission Enquiry',
    description:
      'Enquire about admission at Champaran Heritage School, Laukariya, East Champaran. Session 2027–2028, Nursery to 10th.',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/event',
    title: 'Event Management Company in Bihar | Star Universal Group',
    description:
      'Star Universal Group plans weddings, corporate events, and celebrations across Bihar with premium décor, trusted vendors, and seamless on-ground coordination.',
    canonicalPath: '/events',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/schools',
    title: 'Champaran Heritage School | Laukariya, East Champaran | Star Universal',
    description:
      'Champaran Heritage School in Laukariya, East Champaran — Nursery to 10th. Free admission for 2027–2028 starts January 2027. Run by Star Universal Foundation, Delhi.',
    canonicalPath: '/school',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/foundations',
    title: 'Foundation Working in Bihar | Star Universal Group',
    description:
      'Star Universal Foundation supports community initiatives in Bihar—education, healthcare and social impact programs. Learn about our work and how to contribute.',
    canonicalPath: '/foundation',
    sitemap: false,
    robots: 'noindex,follow',
  },
  {
    path: '/travels',
    title: 'Tour & Travel Services in India | Nepal Tour Packages | Star Universal',
    description:
      'Book curated tour packages for India and Nepal with Star Universal—reliable planning, clear itineraries, and helpful support from start to finish.',
    canonicalPath: '/travel',
    sitemap: false,
    robots: 'noindex,follow',
  },
];
