// Serava Retreats — typed site content. Single source of truth.
// Values marked PLACEHOLDER need to be confirmed and updated via the admin.

export type CategorySlug = 'studios'

export interface Category {
  slug: CategorySlug
  name: string
  filter: string
  units: number
  maxGuests: number
  short: string
  description: string
  bedrooms: string
  bathrooms: string
  amenities: [string, string][]
  photo: string
}

export interface Unit {
  id: string
  category: CategorySlug
  name: string
  maxGuests: number
  status: 'Active' | 'Inactive' | 'Hidden'
}

export interface Amenity {
  icon: string
  title: string
  text: string
}

export interface ExploreEntry {
  key: string
  cat: string
  title: string
  text: string
}

export interface GalleryItem {
  id: string
  cat: string
  caption: string
}

export interface SeoEntry {
  key: string
  route: string
  title: string
  description: string
}

export const property = {
  name: 'Serava Retreats',
  tagline: 'Your Private Island Escape',
  blurb: 'A boutique studio near Eagle Beach, Aruba.',
}

export const contact = {
  email: 'info@seravaretreats.com',    // PLACEHOLDER
  phone: '+297 000 0000',              // PLACEHOLDER
  whatsapp: 'https://wa.me/2970000000', // PLACEHOLDER
  area: 'Eagle Beach Area, Aruba',
}

export const socials = {
  instagram: '',  // PLACEHOLDER
  facebook: '',   // PLACEHOLDER
}

export const integrations = {
  mapsEmbed: '',      // PLACEHOLDER
  notifyEmail: '',    // PLACEHOLDER
  analyticsId: '',    // PLACEHOLDER
}

export const pages = {
  home: {
    heroEyebrow: 'Eagle Beach · Aruba',
    heroTitle: 'Discover Your Private Island Escape',
    heroSubtitle: 'Experience comfort, tranquility, and island living at Serava Retreats in Aruba.',
    heroPrimary: 'View Studio',
    heroSecondary: 'Book Your Stay',
    welcomeTitle: 'A boutique retreat moments from Eagle Beach',
    welcomeBody:
      "Serava Retreats is a carefully appointed studio set among tropical gardens in Aruba's Eagle Beach area. Spend mornings by the shared pool, afternoons on the sand and evenings in a calm, comfortable space made for island living.",
    ctaTitle: 'Your Aruba Escape Awaits',
    ctaBody: 'Get in touch about availability for the studio.',
  },
  about: {
    title: 'A small retreat with a warm Caribbean welcome',
    storyTitle: 'One studio, one easy island rhythm',
    storyBody1:
      "Serava Retreats is a carefully appointed studio in Aruba's Eagle Beach area. We kept it intimate on purpose, so every guest has space to breathe and the people looking after you know you by name.",
    storyBody2:
      'Whether you are travelling as a couple or a solo traveller, Serava is a quiet base from which to enjoy the beach, the island and each other.',
  },
  booking: {
    heading: 'Book Your Stay',
    subheading: 'Your Aruba escape begins here.',
    message:
      'Our online reservation system is coming soon. In the meantime, please contact us directly for accommodation availability and reservation inquiries.',
    primaryLabel: 'Contact Us',
    secondaryLabel: 'Back to Home',
  },
}

export const seo: SeoEntry[] = [
  {
    key: 'home',
    route: '/',
    title: 'Serava Retreats | Boutique Studio Vacation Rental near Eagle Beach, Aruba',
    description:
      'Serava Retreats offers a boutique studio near Eagle Beach, Aruba, with a shared pool, fitness area and tropical outdoor spaces.',
  },
  {
    key: 'accommodations',
    route: '/accommodations',
    title: 'Studio | Aruba Vacation Rental near Eagle Beach | Serava Retreats',
    description:
      'Our studio at Serava Retreats near Eagle Beach, Aruba — air-conditioned, fully equipped and steps from the beach.',
  },
  {
    key: 'amenities',
    route: '/amenities',
    title: 'Amenities | Pool, Fitness & Tropical Gardens | Serava Retreats Aruba',
    description:
      'Shared swimming pool, fitness area, Wi-Fi, parking, air-conditioning and tropical outdoor spaces at Serava Retreats near Eagle Beach, Aruba.',
  },
  {
    key: 'gallery',
    route: '/gallery',
    title: 'Gallery | Photos of Serava Retreats, Eagle Beach Aruba',
    description:
      'Photo gallery of Serava Retreats: the studio, swimming pool and tropical outdoor areas near Eagle Beach, Aruba.',
  },
  {
    key: 'explore',
    route: '/explore-aruba',
    title: 'Explore Aruba | Eagle Beach, Palm Beach & Island Guide | Serava Retreats',
    description:
      'A guide to Eagle Beach, Palm Beach, Arashi Beach, dining, shopping, water activities and attractions near Serava Retreats, Aruba.',
  },
  {
    key: 'about',
    route: '/about',
    title: 'About Us | Serava Retreats, Boutique Studio in Aruba',
    description:
      'Serava Retreats is a boutique studio near Eagle Beach, Aruba, built around comfort, privacy and thoughtful hospitality.',
  },
  {
    key: 'contact',
    route: '/contact',
    title: 'Contact | Serava Retreats, Eagle Beach Aruba',
    description:
      'Contact Serava Retreats about availability and reservations for the studio near Eagle Beach, Aruba.',
  },
  {
    key: 'booking',
    route: '/booking',
    title: 'Book Your Stay | Serava Retreats, Aruba',
    description:
      'Book your stay at Serava Retreats near Eagle Beach, Aruba. Online reservations are coming soon; contact us directly for availability.',
  },
  {
    key: 'studios',
    route: '/accommodations/studios',
    title: 'Studio | Serava Retreats, Eagle Beach Aruba',
    description:
      'Our studio at Serava Retreats near Eagle Beach, Aruba — air-conditioned, with a kitchenette and access to the shared pool.',
  },
]

export const categories: Category[] = [
  {
    slug: 'studios',
    name: 'Serava Studio',
    filter: 'Studio',
    units: 1,
    maxGuests: 2,
    short: 'A bright, air-conditioned studio for couples and solo travellers, a short walk from Eagle Beach.',
    description:
      'Our studio is designed for two. A calm, private base for beach days and slow evenings, with access to the shared pool and tropical outdoor spaces.',
    bedrooms: 'Studio layout (to be confirmed)', // PLACEHOLDER
    bathrooms: 'To be confirmed',               // PLACEHOLDER
    amenities: [
      ['wind', 'Air-conditioning'],
      ['wifi', 'Wi-Fi'],
      ['waves', 'Pool access'],
      ['car', 'Parking'],
      ['trees', 'Outdoor areas'],
    ],
    photo: 'Studio interior',
  },
]

export const units: Unit[] = [
  {
    id: 'studio-1',
    category: 'studios' as CategorySlug,
    name: 'Studio',
    maxGuests: 2,
    status: 'Active' as const,
  },
]

export const amenities: Amenity[] = [
  { icon: 'waves', title: 'Shared Swimming Pool', text: 'A calm pool surrounded by sun loungers and tropical planting.' },
  { icon: 'dumbbell', title: 'Small Fitness Area', text: 'Keep up your routine without leaving the property.' },
  { icon: 'wifi', title: 'Wi-Fi', text: 'Wireless internet throughout the property.' },
  { icon: 'car', title: 'Parking', text: 'On-site parking for guests.' },
  { icon: 'wind', title: 'Air-Conditioned Rooms', text: 'Every accommodation is air-conditioned.' },
  { icon: 'trees', title: 'Outdoor Relaxation', text: 'Shaded tropical spaces to read, rest and unwind.' },
  { icon: 'umbrella', title: 'Near Eagle Beach', text: "Close to one of the Caribbean's best-loved beaches." },
]

export const houseRules: string[] = [
  'Check-in and check-out times to be confirmed', // PLACEHOLDER
  'No smoking inside accommodations',
  'Quiet hours in the evening out of respect for other guests',
  'No parties or events without prior approval',
  'Maximum occupancy must be respected',
]

export const explore: ExploreEntry[] = [
  { key: 'eagle', cat: 'Beaches', title: 'Eagle Beach', text: "Wide, soft white sand, calm turquoise water and the island's famous fofoti trees." },
  { key: 'palm', cat: 'Beaches', title: 'Palm Beach', text: 'Gentle waves and a lively strip of beach bars, restaurants and water sports.' },
  { key: 'arashi', cat: 'Beaches', title: 'Arashi Beach', text: 'A quieter beach on the north-west tip, popular for snorkeling in clear water.' },
  { key: 'dining', cat: 'Dining', title: 'Restaurants & Dining', text: 'From beachfront seafood to Aruban specialties like keshi yena and pan bati.' },
  { key: 'shopping', cat: 'Shopping', title: 'Shopping', text: "Boutiques and markets along Oranjestad's Main Street and the waterfront." },
  { key: 'water', cat: 'Activities', title: 'Water Activities', text: 'Snorkeling, catamaran sails, paddleboarding and windsurfing on the west coast.' },
  { key: 'sights', cat: 'Attractions', title: 'Island Attractions', text: 'Arikok National Park, the California Lighthouse and the Alto Vista Chapel.' },
]

export const galleryCats = ['Property', 'Studio', 'Swimming Pool', 'Outdoor Areas']

export const gallery: GalleryItem[] = [
  { id: 'g-prop-1', cat: 'Property', caption: 'Property entrance' },
  { id: 'g-pool-1', cat: 'Swimming Pool', caption: 'Pool and loungers' },
  { id: 'g-studio-1', cat: 'Studio', caption: 'Studio bedroom' },
  { id: 'g-out-1', cat: 'Outdoor Areas', caption: 'Tropical garden' },
  { id: 'g-prop-2', cat: 'Property', caption: 'Courtyard' },
  { id: 'g-studio-2', cat: 'Studio', caption: 'Studio bathroom' },
  { id: 'g-pool-2', cat: 'Swimming Pool', caption: 'Pool at dusk' },
  { id: 'g-out-2', cat: 'Outdoor Areas', caption: 'Shaded seating' },
]

export const adminUsers = [
  { id: 'u1', name: 'Property Owner', email: 'owner@seravaretreats.com', role: 'Owner', status: 'Active' },
  { id: 'u2', name: 'Front Desk', email: 'frontdesk@seravaretreats.com', role: 'Staff', status: 'Invited' },
]
