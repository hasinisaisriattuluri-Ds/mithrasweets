import { navLinks, shop } from "@/lib/site-data";
import { generalOrderLink } from "@/lib/whatsapp";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-maroon-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Traditional Indian sweets, freshly prepared every day for your celebrations, festivals
            and everyday sweet cravings.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xl font-semibold text-gold-soft">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-primary-foreground/75 transition-colors hover:text-gold-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl font-semibold text-gold-soft">Order</h2>
          <p className="mt-4 text-sm text-primary-foreground/75">
            {shop.phoneDisplay} <span className="text-gold-soft">(placeholder)</span>
          </p>
          <a
            href={generalOrderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="size-4" />
            Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-xs leading-relaxed text-primary-foreground/60 lg:px-8">
          Demo website for a fictional shop. The address, phone number, WhatsApp number, Instagram
          link, prices and reviews are placeholders for illustration.
        </p>
      </div>
    </footer>
  );
}
