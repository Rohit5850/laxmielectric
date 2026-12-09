import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import ShopCard from "@/components/ShopCard";
import { Breadcrumbs, FaqList, JsonLd, SectionHeading } from "@/components/ui";
import { AreaChips, PromiseGrid } from "@/components/sections";
import { nearAreas } from "@/data/areas";
import { services, images, visitCharge } from "@/data/services";
import { site } from "@/data/site";
import { faqSchema, hardwareStoreSchema } from "@/lib/schema";

export const metadata = {
  title: "Electrician & Hardware Shop in Sarnath, Pahariya — Benipur Chauraha",
  description: `${site.parent} (${site.name}), Benipur Chauraha, Sarnath — electrician service aur electrical hardware dukaan. Sarnath, Pahariya, Ashapur, Akatha, Lamahi mein ghar ki wiring, repair aur saaman. Call ${site.phoneDisplay}.`,
  keywords: [
    "electrician in sarnath",
    "electrician in pahariya",
    "hardware shop in sarnath",
    "electrical shop pahariya",
    "electrician near benipur chauraha",
    "laxmi hardware sarnath",
    "electrician 221007",
    "सारनाथ इलेक्ट्रीशियन",
    "सारनाथ हार्डवेयर दुकान",
  ],
  alternates: { canonical: "/sarnath-pahariya" },
};

const products = [
  "Copper wire (FR/FRLS) — sabhi size",
  "MCB, RCCB, DB box",
  "Modular switch aur socket",
  "PVC conduit pipe aur fittings",
  "Ceiling, exhaust aur wall fan",
  "LED bulb, tube, panel aur profile light",
  "Earthing ka saaman",
  "Hardware: taala, kabza, screw, paint aur auzaar",
];

export default function SarnathHubPage() {
  const faqs = [
    {
      q: "Sarnath mein electrician kaise bulayein?",
      a: `${site.phoneDisplay} par call ya WhatsApp kariye, ya website par booking kariye. Hamari dukaan Benipur Chauraha par hai, isliye Sarnath aur Pahariya mein electrician sabse jaldi pahunchta hai.`,
    },
    {
      q: "Laxmi Hardware par electrical saaman milta hai?",
      a: "Haan — wire, MCB, switch, socket, pipe, fan, LED light aur earthing ka saaman dukaan par milta hai. Electrician ke saath kaam karwane par saaman sahi daam aur pakke bill ke saath milta hai.",
    },
    {
      q: "Sarnath–Pahariya mein ghar ki wiring ka rate kya hai?",
      a: `Nayi concealed wiring ka labour ₹22 per sq.ft se, purane ghar ki rewiring ₹18 per sq.ft se. Visiting charge ₹${visitCharge}, jo kaam karwane par adjust hota hai. Free site visit ke baad likhit quote.`,
    },
    {
      q: "Kin ilaakon mein sabse jaldi seva milti hai?",
      a: `${nearAreas.map((a) => a.name).join(", ")} — ye sab hamari dukaan ke aas-paas hain.`,
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="absolute inset-0 -z-10">
          <Image src={images.varanasiGhat} alt="Sarnath, Varanasi" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/90 to-ink" />
        </div>
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Sarnath & Pahariya", href: "/sarnath-pahariya" }]} />
          <span className="eyebrow mt-8">
            <Icon name="pin" className="h-3.5 w-3.5" /> सारनाथ · पहड़िया · बेनीपुर चौराहा
          </span>
          <h1 className="h-display mt-5 max-w-4xl text-4xl leading-[1.05] sm:text-6xl">
            Electrician & Hardware Shop in <span className="text-gold-gradient">Sarnath, Pahariya</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-snow/75 sm:text-lg">
            {site.parent}, Benipur Chauraha (NDRF building ke paas) — ek hi jagah electrician ki seva aur bijli ka saara saaman.
            Ghar ki wiring ho, MCB ho ya fan-light, Sarnath zone mein sabse jaldi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking?area=benipur" className="btn-gold">Electrician Book Karein</Link>
            <a href={`tel:${site.phone}`} className="btn-ghost"><Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <ShopCard />
      </section>

      <section className="container-x grid gap-10 pb-20 lg:grid-cols-2">
        <Reveal className="card p-7 sm:p-9">
          <h2 className="h-display text-2xl sm:text-3xl">Dukaan par kya milta hai</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <li key={p} className="flex gap-3 text-sm">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2.4} />
                <span className="text-snow/85">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="card p-7 sm:p-9">
          <h2 className="h-display text-2xl sm:text-3xl">Sarnath–Pahariya mein electrician services</h2>
          <ul className="mt-6 divide-y divide-line">
            {services.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center justify-between gap-4 py-3 text-sm hover:text-gold-300">
                  <span className="flex items-center gap-3"><Icon name={s.icon} className="h-4 w-4 text-gold-400" />{s.name}</span>
                  <span className="text-mist">₹{s.priceFrom} {s.unit}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-x pb-20">
        <SectionHeading eyebrow="Aas-paas ke mohalle" title="Dukaan ke paas — sabse jaldi seva" />
        <div className="mt-8"><AreaChips list={nearAreas} /></div>
      </section>

      <section className="bg-night py-20">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Hamare vaade" title="Dukaandaar ka bharosa, electrician ki seva" />
          <div className="mt-12"><PromiseGrid /></div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Sarnath — sawal jawab" /></div>
        <div className="lg:col-span-8"><FaqList faqs={faqs} /></div>
      </section>

      <CtaBand title="Sarnath mein bijli ka kaam? Laxmi ko call kariye." />
      <JsonLd data={hardwareStoreSchema()} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
