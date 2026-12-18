import { Check } from "lucide-react";

import { images } from "@/lib/site-data";

const highlights = [
  {
    title: "Authentic Indian flavours",
    text: "Time-honoured recipes from across India, with a special love for Andhra classics.",
  },
  {
    title: "Freshly prepared sweets",
    text: "Small batches made through the day, so every box leaves the counter fresh.",
  },
  {
    title: "Quality ingredients",
    text: "Good ghee, whole milk, hand-picked nuts and fragrant saffron in every recipe.",
  },
  {
    title: "Made for celebrations",
    text: "Special sweets for weddings, festivals and every happy occasion in between.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 h-full w-full rounded-t-full border border-gold"
          />
          <img
            src={images.about}
            alt="Hands shaping a golden laddu over a brass tray of freshly made laddus"
            width={1000}
            height={1250}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/5] w-full rounded-t-full object-cover shadow-lift"
          />
          <div className="absolute -right-3 bottom-8 rounded-2xl bg-maroon-gradient px-6 py-5 text-primary-foreground shadow-lift sm:-right-8">
            <p className="font-display text-3xl leading-none font-semibold text-gold-gradient italic">
              Made fresh
            </p>
            <p className="mt-2 text-xs tracking-[0.25em] text-gold-soft uppercase">
              Every single day
            </p>
          </div>
        </div>

        <div className="reveal">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-deep uppercase">
            Our Story
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-balance text-primary sm:text-5xl">
            A traditional sweet shop with a warm, modern heart
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Mithra Sweets &amp; Bakers is a traditional Indian sweet shop where every recipe is
            treated like a family heirloom. From the first batch of the morning to the last box
            packed at night, our sweets are made by hand and shared with pride.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Whether it is a single box for the family or thousands of pieces for a wedding, we bring
            the same care, the same freshness and the same generous sweetness to every order.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-gold-gradient text-accent-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
