import Link from "next/link";
import { SITE } from "@/data/site";
import { assetPath } from "@/lib/paths";
import { scrollToContact } from "@/lib/scroll";

export function Footer() {
  return (
    <footer
      id="contact"
      className="mt-24 border-t-4 border-clay bg-deep px-6 py-20 text-cream md:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(SITE.logoSrc)}
            alt={SITE.logoAlt}
            className="h-[54px] w-auto drop-shadow-[2px_2px_0_rgba(0,0,0,0.4)] world-studio:brightness-0 world-studio:invert md:h-[60px]"
          />
          <p className="mt-4 max-w-sm text-sm leading-7 opacity-70">
            {SITE.location}. Inquiries for available work, commissions, and internships.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <a
            href={`mailto:${SITE.email}`}
            className="block opacity-85 transition-colors hover:text-gold"
          >
            {SITE.email}
          </a>
          <a
            href={SITE.artstationUrl}
            className="block opacity-85 transition-colors hover:text-gold"
            target="_blank"
            rel="noreferrer"
          >
            {SITE.artstationLabel}
          </a>
          <Link
            href="/shop"
            className="block text-gold transition-colors hover:text-iris"
          >
            Shop
          </Link>
        </div>

        <nav className="flex flex-col gap-3 font-serif text-[15px] font-semibold uppercase tracking-[0.12em] text-cream/90">
          <Link href="/work" className="transition-colors hover:text-gold">
            Work
          </Link>
          <Link href="/about" className="transition-colors hover:text-gold">
            About
          </Link>
          <a
            href="#contact"
            className="transition-colors hover:text-gold"
            onClick={(event) => {
              event.preventDefault();
              scrollToContact();
            }}
          >
            Contact
          </a>
          <Link href="/shop" className="transition-colors hover:text-gold">
            Shop
          </Link>
        </nav>
      </div>

      <p className="mx-auto mt-16 max-w-6xl text-[11px] uppercase tracking-[0.18em] opacity-45">
        © 2026 {SITE.name}. All rights reserved.
      </p>
    </footer>
  );
}
