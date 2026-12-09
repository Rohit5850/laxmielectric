import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import BookingForm from "@/components/BookingForm";
import { Breadcrumbs, FaqList, JsonLd, SectionHeading } from "@/components/ui";
import { AreaChips, PromiseGrid } from "@/components/sections";
import { areas, getArea, areaTypeCopy } from "@/data/areas";
import { services, images, visitCharge } from "@/data/services";
import { site } from "@/data/site";
import ShopCard from "@/components/ShopCard";
import { faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }) {
  const { area } = await params;
  const a = getArea(area);
  if (!a) return {};
  const title = `Electrician in ${a.name}, Varanasi — Wiring & Repair | Book Online`;
  const description = `${a.name} (${a.hindi}), Varanasi mein bharosemand electrician: ghar ki wiring, MCB, fan, light, inverter, AC point aur emergency repair. ₹${visitCharge} visit, fixed rate, 30 din guarantee.`;
  return {
    title,
    description,
    keywords: [
      `electrician in ${a.name.toLowerCase()} varanasi`,
      `electrician ${a.name.toLowerCase()}`,
      `${a.name.toLowerCase()} electrician near me`,
      `house wiring ${a.name.toLowerCase()} varanasi`,
      `${a.hindi} इलेक्ट्रीशियन`,
      `${a.hindi} बिजली मिस्त्री`,
    ],
    alternates: { canonical: `/electrician-in/${a.slug}` },
    openGraph: { title, description, url: `/electrician-in/${a.slug}` },
  };
}

export default async function AreaPage({ params }) {
  const { area } = await params;
  const a = getArea(area);
  if (!a) notFound();

  const typeCopy = areaTypeCopy[a.type];
  const nearby = a.nearby.map(getArea).filter(Boolean);
  const near = a.landmark ? ` — ${a.landmark} ke aas-paas` : "";
  const shopLine = a.near ? ` Hamari dukaan (${site.parent}) Benipur Chauraha par hi hai, isliye ${a.name} mein seva sabse jaldi milti hai.` : "";

  const faqs = [
    {
      q: `${a.name} mein electrician kaise bulayein?`,
      a: `Website par Booking page kholiye, area mein "${a.name}" chuniye aur time slot select kariye. Ya ${site.phoneDisplay} par call/WhatsApp kariye. Hamara electrician aapke chune hue slot mein ${a.name} pahunchega.`,
    },
    {
      q: `${a.name}, Varanasi mein electrician ka charge kitna hai?`,
      a: `${a.name} mein bhi wahi fixed rate hai jo poore Varanasi mein — visiting charge ₹${visitCharge} (kaam par adjust), switch/socket ₹79 se, fan fitting ₹149 se aur nayi wiring ₹22 per sq.ft se.`,
    },
    {
      q: `Kya ${a.name} mein ghar ki poori wiring karte ho?`,
      a: `Haan. ${a.name} mein naye makaan ki concealed wiring, purane ghar ki rewiring, DB board aur earthing ka poora kaam karte hain — free site visit ke saath.`,
    },
    {
      q: `${a.name} mein emergency electrician milega?`,
      a: `Haan, short circuit ya aadha ghar band hone jaisi emergency mein ${a.name} aur aas-paas (${nearby.map((n) => n.name).join(", ")}) mein 24x7 seva milti hai.`,
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="absolute inset-0 -z-10">
          <Image src={images.varanasiGhat} alt={`${a.name}, Varanasi`} fill priority sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/90 to-ink" />
        </div>
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Areas", href: "/areas" }, { name: a.name, href: `/electrician-in/${a.slug}` }]} />
          <span className="eyebrow mt-8">
            <Icon name="pin" className="h-3.5 w-3.5" /> {a.hindi}, वाराणसी
          </span>
          <h1 className="h-display mt-5 max-w-4xl text-4xl leading-[1.05] sm:text-6xl">
            Electrician in <span className="text-gold-gradient">{a.name}</span>, Varanasi
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-snow/75 sm:text-lg">
            {a.name}{near} rehte hain? Ghar ki wiring, MCB trip, fan-light fitting, inverter ya short circuit — {site.name} ka verified
            electrician aapke chune hue time par aapke darwaze par. Fixed rate, likhit quote aur 30 din guarantee.{shopLine}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/booking?area=${a.slug}`} className="btn-gold">{a.name} mein Book Karein</Link>
            <a href={`tel:${site.phone}`} className="btn-ghost"><Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 pb-20 lg:grid-cols-12">
        <Reveal className="card p-7 sm:p-9 lg:col-span-7">
          <h2 className="h-display text-2xl sm:text-3xl">{typeCopy.title}</h2>
          <p className="mt-4 leading-relaxed text-mist">{typeCopy.text}</p>
          <p className="mt-4 leading-relaxed text-mist">
            {a.name} ke saath-saath hum {nearby.map((n, i) => (
              <span key={n.slug}>
                <Link href={`/electrician-in/${n.slug}`} className="text-gold-300 underline-offset-4 hover:underline">{n.name}</Link>
                {i < nearby.length - 2 ? ", " : i === nearby.length - 2 ? " aur " : ""}
              </span>
            ))} mein bhi roz kaam karte hain — isliye {a.name} tak pahunchna hamare liye aasan aur aapke liye jaldi hai.
          </p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-5">
          <h2 className="font-display text-lg font-semibold">{a.name} mein sabse zyada book hone wale kaam</h2>
          <ul className="mt-5 divide-y divide-line rounded-3xl border border-line bg-surface/60">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center justify-between gap-4 px-5 py-4 text-sm transition hover:bg-white/[0.03]">
                  <span className="flex items-center gap-3">
                    <Icon name={s.icon} className="h-4 w-4 text-gold-400" />
                    {s.name}
                  </span>
                  <span className="text-mist">₹{s.priceFrom} {s.unit}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {a.near && (
        <section className="container-x pb-20">
          <ShopCard />
        </section>
      )}

      <section className="bg-night py-20">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={`${a.name} ke liye vaada`} title="Aapke ghar mein kaam, hamari zimmedari" />
          <div className="mt-12"><PromiseGrid /></div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Booking" title={`${a.name} mein electrician book karein`} text="Form bhariye — booking WhatsApp par confirm hogi." />
        </div>
        <div className="lg:col-span-7"><BookingForm defaultArea={a.slug} /></div>
      </section>

      <section className="container-x grid gap-12 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={`${a.name} — sawal jawab`} />
        </div>
        <div className="lg:col-span-8"><FaqList faqs={faqs} /></div>
      </section>

      <section className="container-x pb-6">
        <h2 className="h-display text-2xl">Varanasi ke doosre areas</h2>
        <div className="mt-6"><AreaChips exclude={a.slug} /></div>
      </section>

      <CtaBand title={`${a.name} mein bijli ki dikkat? Abhi call kariye.`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Electrician in ${a.name}, Varanasi`,
          serviceType: "Electrician",
          provider: { "@id": `${site.url}/#business` },
          areaServed: {
            "@type": "Place",
            name: `${a.name}, Varanasi`,
            containedInPlace: { "@type": "City", name: "Varanasi" },
          },
        }}
      />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
