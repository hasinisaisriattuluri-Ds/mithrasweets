import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Products } from "@/components/site/Products";
import { SpecialCollections } from "@/components/site/SpecialCollections";
import { Testimonials } from "@/components/site/Testimonials";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";

const title = "Mithra Sweets & Bakers | Traditional Indian Sweets, Freshly Made";
const description =
  "Kaju katli, gulab jamun, Mysore pak, pootharekulu and more. Freshly prepared Indian sweets, wedding boxes and festive gift hampers. Order on WhatsApp.";

// No og:image here: the photos are served from a relative path, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#sweets"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-primary"
      >
        Skip to our sweets
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <SpecialCollections />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
