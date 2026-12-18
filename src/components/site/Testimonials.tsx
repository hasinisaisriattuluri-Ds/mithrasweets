import { Quote, Star } from "lucide-react";

import { testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

const starSlots = [1, 2, 3, 4, 5];

export function Testimonials() {
  return (
    <section id="reviews" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Customer Testimonials"
          title="Kind words, sweet memories"
          description="Sample reviews written for this demo. They are fictional and not verified customer reviews."
        />
        <ul className="mt-16 grid gap-7 lg:grid-cols-3">
          {testimonials.map((review) => (
            <li
              key={review.name}
              className="reveal relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-soft"
            >
              <Quote
                className="absolute top-6 right-6 size-10 text-gold/40"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <div className="flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {starSlots.map((slot) => (
                  <Star
                    key={slot}
                    aria-hidden="true"
                    className={cn(
                      "size-5",
                      slot <= review.rating ? "fill-gold text-gold" : "text-border",
                    )}
                  />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug text-foreground italic">
                “{review.quote}”
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-maroon-gradient font-display text-xl font-bold text-gold-soft"
                >
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-primary">{review.name}</p>
                  <p className="text-xs tracking-wide text-muted-foreground">{review.occasion}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
