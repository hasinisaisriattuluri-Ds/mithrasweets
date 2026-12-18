import about from "@/assets/about.webp.asset.json";
import andhra from "@/assets/andhra.webp.asset.json";
import badusha from "@/assets/badusha.webp.asset.json";
import bobbatlu from "@/assets/bobbatlu.webp.asset.json";
import desserts from "@/assets/desserts.webp.asset.json";
import festival from "@/assets/festival.webp.asset.json";
import gulabJamun from "@/assets/gulab-jamun.webp.asset.json";
import hamper from "@/assets/hamper.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import interior from "@/assets/interior.webp.asset.json";
import kajuKatli from "@/assets/kaju-katli.webp.asset.json";
import motichoorLaddu from "@/assets/motichoor-laddu.webp.asset.json";
import mysorePak from "@/assets/mysore-pak.webp.asset.json";
import pootharekulu from "@/assets/pootharekulu.webp.asset.json";
import preparation from "@/assets/preparation.webp.asset.json";
import rasmalai from "@/assets/rasmalai.webp.asset.json";
import wedding from "@/assets/wedding.webp.asset.json";

export const images = {
  hero: hero.url,
  about: about.url,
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
    image: kajuKatli.url,
  },
  {
    name: "Gulab Jamun",
    pricePerKg: 300,
    description: "Soft khoya dumplings soaked in warm, rose-scented sugar syrup.",
    tag: "Classic",
    image: gulabJamun.url,
  },
  {
    name: "Mysore Pak",
    pricePerKg: 450,
    description: "Melt-in-the-mouth gram flour fudge, slow-cooked with generous ghee.",
    tag: "South Indian",
    image: mysorePak.url,
  },
  {
    name: "Motichoor Laddu",
    pricePerKg: 400,
    description: "Tiny saffron-hued boondi pearls shaped into festive, fragrant laddus.",
    tag: "Festive",
    image: motichoorLaddu.url,
  },
  {
    name: "Badusha",
    pricePerKg: 350,
    description: "Flaky, layered pastry rounds glazed in a light cardamom syrup.",
    tag: "Traditional",
    image: badusha.url,
  },
  {
    name: "Rasmalai",
    pricePerKg: 500,
    description: "Pillowy paneer discs resting in chilled saffron and pistachio milk.",
    tag: "Chilled",
    image: rasmalai.url,
  },
  {
    name: "Pootharekulu",
    pricePerKg: 600,
    description: "Andhra's famous paper sweet: wafer-thin rice sheets with jaggery and ghee.",
    tag: "Andhra Special",
    image: pootharekulu.url,
  },
  {
    name: "Bobbatlu",
    pricePerKg: 300,
    description: "Soft sweet flatbreads filled with chana dal and jaggery, roasted in ghee.",
    tag: "Homestyle",
    image: bobbatlu.url,
  },
];

export const specialCollections = [
  {
    title: "Festival Special Sweets",
    description:
      "Diwali, Sankranti, Ugadi and Raksha Bandhan assortments, made in fresh batches for the season.",
    image: festival.url,
  },
  {
    title: "Wedding Sweet Boxes",
    description:
      "Elegant boxes for invitations, return gifts and the big day, packed to order in any quantity.",
    image: wedding.url,
  },
  {
    title: "Gift Hampers",
    description:
      "Curated hampers of sweets, dry fruits and savouries for family, clients and colleagues.",
    image: hamper.url,
  },
  {
    title: "Traditional Andhra Sweets",
    description:
      "Ariselu, sunnundalu, kaja and pootharekulu prepared the way our grandmothers made them.",
    image: andhra.url,
  },
];

export const gallery = [
  {
    label: "Indian sweets",
    alt: "Kaju katli diamonds with silver leaf",
    image: kajuKatli.url,
    span: "wide",
  },
  {
    label: "Sweet preparation",
    alt: "Jalebi frying in a kadai of hot ghee",
    image: preparation.url,
    span: "tall",
  },
  {
    label: "Festive gift boxes",
    alt: "Maroon and gold wedding sweet boxes",
    image: wedding.url,
    span: "normal",
  },
  {
    label: "Traditional Indian desserts",
    alt: "Bowls of kheer, halwa and jalebi seen from above",
    image: desserts.url,
    span: "normal",
  },
  {
    label: "Sweet shop interiors",
    alt: "Glass counters filled with trays of sweets",
    image: interior.url,
    span: "wide",
  },
  {
    label: "Festive gift boxes",
    alt: "Gift hamper with sweets and dry fruits",
    image: hamper.url,
    span: "normal",
  },
  {
    label: "Indian sweets",
    alt: "Festive thali of assorted sweets with diyas",
    image: festival.url,
    span: "normal",
  },
  {
    label: "Sweet preparation",
    alt: "Hands shaping fresh laddus over a brass tray",
    image: about.url,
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
