import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/site-data";
import { generalOrderLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./WhatsAppIcon";

const promises = ["Freshly made every day", "Premium ingredients", "Celebration gifting"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-maroon-deep">
      <img
        src={images.hero}
        alt="Brass platters of kaju katli, motichoor laddu, mysore pak and gulab jamun on maroon silk"
        width={1792}
        height={1008}
        fetchPriority="high"
        decoding="async"
        className="slow-zoom absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-maroon-deep via-maroon-deep/85 to-maroon-deep/10 max-md:bg-linear-to-b max-md:from-maroon-deep/90 max-md:via-maroon-deep/75 max-md:to-maroon-deep/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-maroon-deep to-transparent"
      />

      <div className="mx-auto flex min-h-svh max-w-7xl lg:min-h-[min(100svh,58rem)] flex-col justify-center px-5 pt-32 pb-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="rise-in inline-flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold-soft uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Traditional Indian Sweets
          </p>
          <h1
            className="rise-in mt-6 text-5xl leading-[1.02] font-semibold text-balance text-primary-foreground sm:text-7xl lg:text-[5.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            Sweet Moments, <span className="text-gold-gradient italic">Made Special.</span>
          </h1>
          <p
            className="rise-in mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            Discover the authentic taste of India with freshly prepared sweets, traditional
            delicacies and delicious treats made with love.
          </p>
          <div
            className="rise-in mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "360ms" }}
          >
            <Button asChild variant="gold" size="xl">
              <a href="#sweets">
                Explore Our Sweets
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <a href={generalOrderLink} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
              </a>
            </Button>
          </div>

          <ul
            className="rise-in mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-gold/25 pt-6 text-sm text-primary-foreground/80"
            style={{ animationDelay: "480ms" }}
          >
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
