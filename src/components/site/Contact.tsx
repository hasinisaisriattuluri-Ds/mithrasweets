import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { shop } from "@/lib/site-data";
import { generalOrderLink } from "@/lib/whatsapp";

import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

function PlaceholderTag() {
  return (
    <span className="ml-2 rounded-full border border-gold-deep/40 bg-gold-soft/40 px-2 py-0.5 align-middle font-sans text-[0.6rem] font-semibold tracking-[0.15em] text-accent-foreground uppercase">
      Placeholder
    </span>
  );
}

function InfoRow({
  icon,
  title,
  placeholder = false,
  children,
}: {
  icon: ReactNode;
  title: string;
  placeholder?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold bg-secondary text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-xl font-semibold text-primary">
          {title}
          {placeholder ? <PlaceholderTag /> : null}
        </h3>
        <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title="Visit us or order from home"
          description="Drop by the shop, call us, or send a message on WhatsApp and we will pack your order fresh."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="reveal flex flex-col gap-8 rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10">
            <InfoRow
              icon={<MapPin className="size-5" aria-hidden="true" />}
              title="Address"
              placeholder
            >
              <address className="not-italic">
                {shop.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </InfoRow>

            <InfoRow icon={<Clock className="size-5" aria-hidden="true" />} title="Opening Hours">
              <dl className="grid gap-1">
                {shop.hours.map((slot) => (
                  <div key={slot.days} className="flex flex-wrap justify-between gap-x-6">
                    <dt>{slot.days}</dt>
                    <dd className="font-medium text-foreground">{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </InfoRow>

            <InfoRow
              icon={<Phone className="size-5" aria-hidden="true" />}
              title="Phone"
              placeholder
            >
              <a href={shop.phoneHref} className="font-medium text-foreground hover:text-primary">
                {shop.phoneDisplay}
              </a>
            </InfoRow>

            <InfoRow
              icon={<Instagram className="size-5" aria-hidden="true" />}
              title="Instagram"
              placeholder
            >
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary"
              >
                {shop.instagramHandle}
              </a>
            </InfoRow>

            <div className="mt-auto border-t border-border pt-8">
              <Button asChild variant="whatsapp" size="xl" className="w-full sm:w-auto">
                <a href={generalOrderLink} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  Chat with us on WhatsApp
                </a>
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Demo button: it opens WhatsApp with the placeholder number {shop.phoneDisplay}.
              </p>
            </div>
          </div>

          <div className="reveal relative min-h-[26rem] overflow-hidden rounded-3xl border border-gold/40 bg-maroon-gradient shadow-lift">
            <div aria-hidden="true" className="pattern-dots absolute inset-0 opacity-50" />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 500"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full text-gold opacity-30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M-20 120 C120 90 220 180 340 150 S520 60 640 110" />
              <path d="M-20 300 C100 280 200 360 330 330 S500 260 640 320" />
              <path d="M120 -20 C150 120 90 240 140 360 S200 470 180 540" />
              <path d="M420 -20 C400 100 470 220 430 340 S380 460 420 540" />
              <path d="M-20 420 L640 200" strokeDasharray="6 8" />
            </svg>
            <div className="relative flex h-full min-h-[26rem] flex-col items-center justify-center p-8 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-gold-gradient text-accent-foreground shadow-lift">
                <MapPin className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-3xl font-semibold text-primary-foreground">
                Google Maps placeholder
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                The shop's live map goes here once a real address is added. For now, this is a
                sample location in Vijayawada.
              </p>
              <Button asChild variant="onDark" size="pill" className="mt-7">
                <a href={shop.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Open Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
