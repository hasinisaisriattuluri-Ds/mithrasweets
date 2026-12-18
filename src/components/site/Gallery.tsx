import { gallery } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

const spanClass = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  normal: "",
} as const;

export function Gallery() {
  return (
    <section id="gallery" className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="A glimpse inside Mithra Sweets"
          description="From the kadai to the counter to your celebration."
        />
        <ul className="mt-16 grid auto-rows-[15rem] grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item) => (
            <li
              key={item.alt}
              className={cn(
                "reveal group relative overflow-hidden rounded-2xl shadow-soft",
                spanClass[item.span],
              )}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-maroon-deep/80 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-4 rounded-full border border-gold/50 bg-maroon-deep/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-gold-soft backdrop-blur-sm">
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
