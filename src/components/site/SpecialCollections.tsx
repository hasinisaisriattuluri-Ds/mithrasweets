import { ArrowUpRight } from "lucide-react";

import { specialCollections } from "@/lib/site-data";
import { whatsappLink } from "@/lib/whatsapp";

import { SectionHeading } from "./SectionHeading";

export function SpecialCollections() {
  return (
    <section id="collections" className="relative bg-maroon-gradient py-24 sm:py-32">
      <div aria-hidden="true" className="pattern-dots absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          onDark
          eyebrow="Special Collections"
          title="Made for the moments that matter"
          description="Thoughtfully curated assortments for festivals, weddings and gifting, packed beautifully and prepared to order."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialCollections.map((collection) => (
            <a
              key={collection.title}
              href={whatsappLink(
                `Hello Mithra Sweets & Bakers, I would like to know more about your ${collection.title}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-gold/30 shadow-lift"
            >
              <img
                src={collection.image}
                alt=""
                width={1000}
                height={1250}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-maroon-deep from-15% via-maroon-deep/85 via-50% to-transparent to-80%"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-3xl leading-tight font-semibold text-primary-foreground">
                  {collection.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide text-gold-soft">
                  Enquire on WhatsApp
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
