import { products } from "@/lib/site-data";

import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function Products() {
  return (
    <section id="sweets" className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Sweet Collections"
          title="Handcrafted favourites, fresh from our kitchen"
          description="From silver-leafed kaju katli to Andhra's beloved pootharekulu, choose your favourites and order in a tap."
        />
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Prices shown are sample prices for this demo website.
        </p>
      </div>
    </section>
  );
}
