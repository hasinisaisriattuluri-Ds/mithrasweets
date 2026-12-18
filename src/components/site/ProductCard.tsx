import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/site-data";
import { productOrderLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          width={1000}
          height={750}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 rounded-full bg-maroon-deep/85 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.18em] text-gold-soft uppercase backdrop-blur-sm">
          {product.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl font-semibold text-primary">{product.name}</h3>
          <p className="shrink-0 font-display text-2xl font-bold text-gold-deep">
            ₹{product.pricePerKg}
            <span className="font-sans text-xs font-medium text-muted-foreground">/kg</span>
          </p>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <Button asChild size="pill" className="mt-5 w-full">
          <a
            href={productOrderLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-4" />
            Order Now
          </a>
        </Button>
      </div>
    </article>
  );
}
