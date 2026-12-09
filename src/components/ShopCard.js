import Icon from "./Icon";
import { site } from "@/data/site";

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
const mapsEmbed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&output=embed`;

// Dukaan ka pata + Google Map — local SEO aur bharose ke liye
export default function ShopCard({ heading = "h2" }) {
  const H = heading;
  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-gold-400/20 bg-surface/70 lg:grid-cols-2">
      <div className="relative min-h-72 lg:min-h-full">
        <iframe
          title={`${site.parent} — ${site.landmark}, Sarnath, Varanasi ka map`}
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale-[60%] invert-[90%] hue-rotate-180"
        />
      </div>
      <div className="p-7 sm:p-10">
        <span className="eyebrow">
          <Icon name="pin" className="h-3.5 w-3.5" /> Hamari dukaan
        </span>
        <H className="h-display mt-5 text-2xl sm:text-3xl">
          {site.parent}, <span className="text-gold-gradient">Benipur Chauraha</span>
        </H>
        <address className="mt-5 space-y-4 text-[15px] not-italic text-snow/85">
          <p className="flex gap-3">
            <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
            <span>
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </span>
          </p>
          <p className="flex gap-3">
            <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
            <span>
              {site.shopHoursDisplay}
              <br />
              <span className="text-mist">Electrician: {site.hoursDisplay}</span>
            </span>
          </p>
          <a href={`tel:${site.phone}`} className="flex gap-3 hover:text-gold-300">
            <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" /> {site.phoneDisplay}
          </a>
        </address>
        <p className="mt-5 text-sm leading-relaxed text-mist">
          Wire, MCB, switch, pipe, fan, LED — sab saaman dukaan par. Saath mein electrician ki seva: Sarnath, Pahariya, Ashapur,
          Akatha aur aas-paas ke mohallon mein sabse jaldi.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={mapsDirections} target="_blank" rel="noopener" className="btn-gold">
            <Icon name="pin" className="h-4 w-4" /> Rasta Dekhein
          </a>
          <a href={`tel:${site.phone}`} className="btn-ghost">
            <Icon name="phone" className="h-4 w-4" /> Call Karein
          </a>
        </div>
      </div>
    </div>
  );
}
