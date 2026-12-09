"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { site } from "@/data/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Rate List" },
  { href: "/areas", label: "Areas" },
  { href: "/sarnath-pahariya", label: "Hamari Dukaan" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link href="/" aria-label={`${site.name} — Home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition hover:text-gold-300 ${
                pathname === n.href ? "text-gold-300" : "text-snow/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-snow/90 hover:text-gold-300 md:flex"
          >
            <Icon name="phone" className="h-4 w-4 text-gold-400" />
            {site.phoneDisplay}
          </a>
          <Link href="/booking" className="btn-gold !px-4 !py-2.5 sm:!px-5">
            Book Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-snow lg:hidden"
            aria-label={open ? "Menu band karein" : "Menu kholein"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="container-x flex h-[calc(100dvh-4rem)] flex-col gap-1 pt-4 pb-10">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/booking", label: "Booking" }].map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {n.label}
                <Icon name="arrow" className="h-5 w-5 text-gold-400" />
              </Link>
            ))}
            <div className="mt-auto grid grid-cols-2 gap-3">
              <a href={`tel:${site.phone}`} className="btn-ghost">
                <Icon name="phone" className="h-4 w-4" /> Call
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} className="btn-gold" target="_blank" rel="noopener">
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
