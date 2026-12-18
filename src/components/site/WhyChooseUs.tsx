import { Gem, PartyPopper, ScrollText, Sunrise } from "lucide-react";

import { SectionHeading } from "./SectionHeading";

const features = [
  {
    icon: Sunrise,
    title: "Freshly Made Every Day",
    text: "Our kitchen starts before sunrise, so what you take home was made the same day.",
  },
  {
    icon: ScrollText,
    title: "Authentic Traditional Taste",
    text: "Recipes passed down through generations and followed without shortcuts.",
  },
  {
    icon: Gem,
    title: "Premium Ingredients",
    text: "Rich ghee, fresh milk, quality nuts and real saffron, never anything less.",
  },
  {
    icon: PartyPopper,
    title: "Perfect for Every Celebration",
    text: "From a small pooja at home to a grand wedding, we have the right sweets for it.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Why Choose Us?" title="Sweetness you can trust" />
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="reveal group rounded-2xl border border-border bg-card p-8 text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-lift"
            >
              <span className="mx-auto grid size-16 place-items-center rounded-full border border-gold bg-secondary text-primary transition-colors duration-500 group-hover:bg-maroon-gradient group-hover:text-gold-soft">
                <feature.icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-primary">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
