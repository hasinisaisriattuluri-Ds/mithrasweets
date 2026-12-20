/** Photos are local files in public/images, so they ship with every build and host. */
export const images = {
  hero: "/images/hero.webp",
  about: "/images/about.webp",
};

/**
 * Demo contact details. Every value here is a placeholder for a fictional shop:
 * replace them with the real shop's details before going live.
 */
export const shop = {
  name: "Mithra Sweets & Bakers",
  shortName: "Mithra Sweets",
  whatsappNumber: "910000000000",
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  address: ["Shop No. 00, Sample Street", "Demo Nagar, Vijayawada", "Andhra Pradesh 520000"],
  instagramHandle: "@mithrasweets.demo",
  instagramUrl: "https://www.instagram.com/",
  mapsUrl: "https://www.google.com/maps",
  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 10:00 PM" },
    { days: "Sunday", time: "9:00 AM – 9:00 PM" },
    { days: "Festival days", time: "Open till midnight" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Sweets", href: "#sweets" },
  { label: "Collections", href: "#collections" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export type Product = {
  name: string;
  pricePerKg: number;
  description: string;
  tag: string;
  image: string;
};

export const products: Product[] = [
  {
    name: "Kaju Katli",
    pricePerKg: 650,
    description: "Silky cashew fudge cut into diamonds and finished with delicate silver leaf.",
    tag: "Bestseller",
    image: "/images/kaju-katli.webp",
  },
  {
    name: "Gulab Jamun",
    pricePerKg: 300,
    description: "Soft khoya dumplings soaked in warm, rose-scented sugar syrup.",
    tag: "Classic",
    image: "/images/gulab-jamun.webp",
  },
  {
    name: "Mysore Pak",
    pricePerKg: 450,
    description: "Melt-in-the-mouth gram flour fudge, slow-cooked with generous ghee.",
    tag: "South Indian",
    image: "/images/mysore-pak.webp",
  },
  {
    name: "Motichoor Laddu",
    pricePerKg: 400,
    description: "Tiny saffron-hued boondi pearls shaped into festive, fragrant laddus.",
    tag: "Festive",
    image: "/images/motichoor-laddu.webp",
  },
  {
    name: "Badusha",
    pricePerKg: 350,
    description: "Flaky, layered pastry rounds glazed in a light cardamom syrup.",
    tag: "Traditional",
    image: "/images/badusha.webp",
  },
  {
    name: "Rasmalai",
    pricePerKg: 500,
    description: "Pillowy paneer discs resting in chilled saffron and pistachio milk.",
    tag: "Chilled",
    image: "/images/rasmalai.webp",
  },
  {
    name: "Pootharekulu",
    pricePerKg: 600,
    description: "Andhra's famous paper sweet: wafer-thin rice sheets with jaggery and ghee.",
    tag: "Andhra Special",
    image: "/images/pootharekulu.webp",
  },
  {
    name: "Bobbatlu",
    pricePerKg: 300,
    description: "Soft sweet flatbreads filled with chana dal and jaggery, roasted in ghee.",
    tag: "Homestyle",
    image: "/images/bobbatlu.webp",
  },
];

export const specialCollections = [
  {
    title: "Festival Special Sweets",
    description:
      "Diwali, Sankranti, Ugadi and Raksha Bandhan assortments, made in fresh batches for the season.",
    image: "/images/festival.webp",
  },
  {
    title: "Wedding Sweet Boxes",
    description:
      "Elegant boxes for invitations, return gifts and the big day, packed to order in any quantity.",
    image: "/images/wedding.webp",
  },
  {
    title: "Gift Hampers",
    description:
      "Curated hampers of sweets, dry fruits and savouries for family, clients and colleagues.",
    image: "/images/hamper.webp",
  },
  {
    title: "Traditional Andhra Sweets",
    description:
      "Ariselu, sunnundalu, kaja and pootharekulu prepared the way our grandmothers made them.",
    image: "/images/andhra.webp",
  },
];

export const gallery = [
  {
    label: "Indian sweets",
    alt: "Kaju katli diamonds with silver leaf",
    image: "/images/kaju-katli.webp",
    span: "wide",
  },
  {
    label: "Sweet preparation",
    alt: "Jalebi frying in a kadai of hot ghee",
    image: "/images/preparation.webp",
    span: "tall",
  },
  {
    label: "Festive gift boxes",
    alt: "Maroon and gold wedding sweet boxes",
    image: "/images/wedding.webp",
    span: "normal",
  },
  {
    label: "Traditional Indian desserts",
    alt: "Bowls of kheer, halwa and jalebi seen from above",
    image: "/images/desserts.webp",
    span: "normal",
  },
  {
    label: "Sweet shop interiors",
    alt: "Glass counters filled with trays of sweets",
    image: "/images/interior.webp",
    span: "wide",
  },
  {
    label: "Festive gift boxes",
    alt: "Gift hamper with sweets and dry fruits",
    image: "/images/hamper.webp",
    span: "normal",
  },
  {
    label: "Indian sweets",
    alt: "Festive thali of assorted sweets with diyas",
    image: "/images/festival.webp",
    span: "normal",
  },
  {
    label: "Sweet preparation",
    alt: "Hands shaping fresh laddus over a brass tray",
    image: "/images/about.webp",
    span: "wide",
  },
] as const;

/** Fictional demo reviews for illustration only: not real or verified customers. */
export const testimonials = [
  {
    name: "Lakshmi P.",
    occasion: "Sample review · Wedding order",
    rating: 5,
    quote:
      "The sweet boxes for my daughter's wedding looked beautiful, and every guest asked where the kaju katli came from.",
  },
  {
    name: "Arjun R.",
    occasion: "Sample review · Festival gifting",
    rating: 5,
    quote:
      "We sent Diwali hampers to our whole team. Everything arrived fresh and was packed with real care.",
  },
  {
    name: "Sravani K.",
    occasion: "Sample review · Regular customer",
    rating: 4,
    quote:
      "The pootharekulu tastes just like the ones from my grandmother's village. It has become our Sunday habit.",
  },
];
