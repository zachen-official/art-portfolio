"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/site";
import { assetPath } from "@/lib/paths";
import { scrollToContact } from "@/lib/scroll";

type NavLink = { href: string; label: string; contact?: boolean };

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links: NavLink[] = [
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "#contact", label: "Contact", contact: true },
    { href: "/store", label: "Store" },
  ];

  const desktopLinkClass =
    "font-semibold text-forest/90 transition-colors duration-300 hover:text-forest";
  const mobileLinkClass =
    "block font-semibold text-forest transition-colors hover:text-iris";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function onContactClick(event: MouseEvent) {
    event.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    scrollToContact();
  }

  function renderNavItem(link: NavLink, className: string) {
    if (link.contact) {
      return (
        <a href="#contact" className={className} onClick={onContactClick}>
          {link.label}
        </a>
      );
    }

    return (
      <Link href={link.href} className={className} onClick={() => setOpen(false)}>
        {link.label}
      </Link>
    );
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled || open
          ? "border-b border-gold/35 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <Link
          href="/"
          className="inline-flex items-center"
          onClick={() => setOpen(false)}
          aria-label={SITE.name}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(SITE.logoHeaderSrc)}
            alt={SITE.logoAlt}
            className="h-[64px] w-auto max-w-none object-contain object-left brightness-0 invert md:h-[92px]"
          />
        </Link>

        <ul className="hidden items-center gap-8 text-[14px] uppercase tracking-[0.2em] md:flex">
          {links.map((link) => (
            <li key={link.href}>
              {renderNavItem(link, desktopLinkClass)}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="text-forest md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-gold/20 bg-mist/95 transition-[max-height,opacity] duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-6 px-6 py-8 text-[14px] uppercase tracking-[0.2em]">
          {links.map((link) => (
            <li key={link.href}>
              {renderNavItem(link, mobileLinkClass)}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}