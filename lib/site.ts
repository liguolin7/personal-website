/**
 * Everything a visitor reads lives here.
 *
 * Placeholder copy, photographs, pricing and contact details are listed in
 * PLACEHOLDERS.md. Replace the values below with your own — components do not
 * need to change unless you want to add sections.
 */

export const site = {
  name: "Mira Sato",
  role: "Photographer",
  email: "hello@mirasato.com",
  location: "Kyoto, Japan",
  availability: "Commissions open for 2026",
  /** Used for canonical URLs, sitemap and structured data. */
  url: "https://mirasato.example",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Rates", href: "#rates" },
  { label: "Contact", href: "#contact" },
] as const

export type Photo = {
  src: string
  alt: string
  title: string
  meta: string
  width: number
  height: number
  sizes: string
  /** Grid span and vertical offset, applied from the `sm` breakpoint up. */
  className: string
}

export const heroImage = {
  src: "/work/hero-coast.jpg",
  alt: "A hazy coastline seen from a cliff path, the shoreline fading into fog.",
  caption: "Hazy coast, early morning",
  meta: "35mm, 2024",
  width: 1600,
  height: 900,
} as const

export const photos: Photo[] = [
  {
    src: "/work/late-light.jpg",
    alt: "A woman with long hair stands in tall golden grass, the low sun behind her.",
    title: "Late light, Yamanashi",
    meta: "Portrait · 2025",
    width: 900,
    height: 1125,
    sizes: "(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw",
    className: "sm:col-span-7",
  },
  {
    src: "/work/night-market.jpg",
    alt: "A narrow market street at dusk, strung with warm bulbs, empty of people.",
    title: "Night market, Lisbon",
    meta: "Documentary · 2024",
    width: 900,
    height: 1125,
    sizes: "(min-width: 1024px) 420px, (min-width: 640px) 40vw, 100vw",
    className: "sm:col-span-5 sm:mt-40",
  },
  {
    src: "/work/two-on-the-bay.jpg",
    alt: "Two people sit close together on a bench above the bay, their shadows stretching toward the camera.",
    title: "Two on the bay",
    meta: "Couple · 2024",
    width: 1200,
    height: 800,
    sizes: "(min-width: 1024px) 420px, (min-width: 640px) 40vw, 100vw",
    className: "sm:col-span-5 sm:mt-32",
  },
  {
    src: "/work/path-through-pines.jpg",
    alt: "A winding stone path through a forest of tall, straight pines.",
    title: "Path through pines",
    meta: "Landscape · 2025",
    width: 1200,
    height: 800,
    sizes: "(min-width: 1024px) 640px, (min-width: 640px) 55vw, 100vw",
    className: "sm:col-span-7",
  },
  {
    src: "/work/crossing.jpg",
    alt: "A man in a dark coat walks alone across an empty city crossing on a grey morning.",
    title: "Crossing, Market Street",
    meta: "Street · 2023",
    width: 1200,
    height: 800,
    sizes: "(min-width: 1024px) 520px, (min-width: 640px) 48vw, 100vw",
    className: "sm:col-span-6",
  },
  {
    src: "/work/winter-sea.jpg",
    alt: "A wide, flat sea under heavy cloud, photographed in black and white.",
    title: "Winter sea, Hokkaido",
    meta: "Landscape · 2023",
    width: 1200,
    height: 800,
    sizes: "(min-width: 1024px) 520px, (min-width: 640px) 48vw, 100vw",
    className: "sm:col-span-6 sm:mt-10",
  },
]

export const aboutImage = {
  src: "/work/on-assignment.jpg",
  alt: "A hiker with a backpack stands on a ridge above a valley filled with morning haze.",
  caption: "On assignment, Northern Alps",
  width: 900,
  height: 1200,
} as const

export const subjects = [
  {
    label: "Portraits",
    detail: "At home, in studio, or somewhere that matters to you",
  },
  {
    label: "Couples & weddings",
    detail: "Small ceremonies, long engagements, quiet days",
  },
  {
    label: "Documentary",
    detail: "Editorial, artist profiles, and long-form personal work",
  },
] as const

export type Session = {
  name: string
  summary: string
  coverage: string
  frames: string
  delivery: string
  price: string
}

export const sessions: Session[] = [
  {
    name: "Portrait session",
    summary: "One person, one quiet hour, no rush.",
    coverage: "90 minutes · one location",
    frames: "25 images",
    delivery: "10 days",
    price: "€450",
  },
  {
    name: "Couples & engagement",
    summary: "Two people, a place they like, and a walk.",
    coverage: "2–3 hours · up to two locations",
    frames: "60 images",
    delivery: "2 weeks",
    price: "€780",
  },
  {
    name: "Wedding day",
    summary: "A small wedding, photographed without ceremony.",
    coverage: "Up to 10 hours · second optional",
    frames: "350 images",
    delivery: "4 weeks",
    price: "€2,400",
  },
  {
    name: "Editorial & documentary",
    summary:
      "Commissioned stories, portraits on location, and artist profiles.",
    coverage: "Per day · multi-day welcome",
    frames: "40 images per day",
    delivery: "3 weeks",
    price: "€1,200",
  },
]
