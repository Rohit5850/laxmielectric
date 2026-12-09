import Link from "next/link";
import Logo from "./Logo";
import Icon, { WhatsAppIcon } from "./Icon";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { areas } from "@/data/areas";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-line bg-night pb-28 lg:pb-10">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo gid="lg-gold-f" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
            {site.name} ({site.parent}) — Varanasi mein ghar ki poori wiring, repair aur 24x7 emergency electrician service.
            Fixed rate, likhit quote aur 30 din ki guarantee.
          </p>
          <address className="mt-6 space-y-3 text-sm not-italic text-snow/85">
            <a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-gold-300">
              <Icon name="phone" className="h-4 w-4 text-gold-400" /> {site.phoneDisplay}
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-gold-300">
              <WhatsAppIcon className="h-4 w-4 text-gold-400" /> WhatsApp par booking
            </a>
            <p className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </p>
            <p className="flex items-start gap-3">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> {site.hoursDisplay}
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold tracking-wider text-gold-300 uppercase">Services</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-mist hover:text-snow">
                  {s.name} in Varanasi
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <h2 className="font-display text-sm font-semibold tracking-wider text-gold-300 uppercase">
            Varanasi mein hamari seva
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/electrician-in/${a.slug}`} className="text-mist hover:text-snow">
                  Electrician in {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-line pt-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}, Varanasi. Sabhi adhikaar surakshit.</p>
        <div className="flex gap-5">
          <Link href="/sarnath-pahariya" className="hover:text-snow">Sarnath–Pahariya Dukaan</Link>
          <Link href="/pricing" className="hover:text-snow">Rate List</Link>
          <Link href="/areas" className="hover:text-snow">Service Areas</Link>
          <Link href="/booking" className="hover:text-snow">Booking</Link>
        </div>
      </div>
    </footer>
  );
}
