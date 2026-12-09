import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { Breadcrumbs, FaqList, JsonLd, SectionHeading } from "@/components/ui";
import { ServicesGrid, AreaChips, Steps } from "@/components/sections";
import { services, getService, visitCharge } from "@/data/services";
import { site } from "@/data/site";
import { homeFaqs } from "@/data/seo";
import { serviceSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = `${s.name} in Varanasi — ₹${s.priceFrom} ${s.unit} se`;
  const description = `${s.hindi}: ${s.short} Varanasi ke har area mein verified electrician, fixed rate aur 30 din guarantee. Online booking karein.`;
  return {
    title,
    description,
    keywords: [...s.keywords, "electrician in varanasi", `${s.name.toLowerCase()} near me`],
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title, description, url: `/services/${s.slug}`, images: [{ url: s.image, width: 1600, height: 1067, alt: s.name }] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const faqs = [...s.faqs, homeFaqs[1], homeFaqs[4]];

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="absolute inset-0 -z-10">
          <Image src={s.image} alt={`${s.name} in Varanasi`} fill priority sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/90 to-ink" />
        </div>
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow">
                <Icon name={s.icon} className="h-3.5 w-3.5" /> {s.hindi}
              </span>
              <h1 className="h-display mt-5 text-4xl leading-[1.05] sm:text-6xl">
                {s.name} <span className="text-gold-gradient">in Varanasi</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-snow/75 sm:text-lg">{s.short}</p>
            </div>
            <div className="card p-6 lg:col-span-4">
              <p className="text-sm text-mist">Labour rate shuru</p>
              <p className="h-display mt-1 text-4xl text-gold-gradient">
                ₹{s.priceFrom} <span className="text-base text-mist">{s.unit}</span>
              </p>
              <p className="mt-2 text-xs text-mist">Visiting charge ₹{visitCharge} · kaam par adjust · material alag</p>
              <div className="mt-5 grid gap-2">
                <Link href={`/booking?service=${s.slug}`} className="btn-gold">Ye Service Book Karein</Link>
                <a href={`tel:${site.phone}`} className="btn-ghost"><Icon name="phone" className="h-4 w-4" /> Call Karein</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="h-display text-3xl">Varanasi mein {s.hindi.toLowerCase()} — hum kaise karte hain</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-mist">{s.intro}</p>
          </Reveal>
          <Reveal className="mt-10">
            <h2 className="h-display text-2xl">Is service mein kya-kya shaamil hai</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.includes.map((it) => (
                <li key={it} className="flex gap-3 rounded-2xl border border-line bg-surface/60 p-4 text-sm">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2.4} />
                  <span className="text-snow/90">{it}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <aside className="lg:col-span-5">
          <Reveal className="relative h-80 overflow-hidden rounded-3xl border border-line lg:sticky lg:top-28 lg:h-[460px]">
            <Image src={s.image} alt={`${s.hindi} — Varanasi electrician`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
            <ul className="absolute bottom-5 left-5 right-5 space-y-2 text-sm">
              {["Fixed rate, likhit quote", "30 din service guarantee", "ISI mark material"].map((t) => (
                <li key={t} className="flex items-center gap-2 font-medium">
                  <Icon name="shield" className="h-4 w-4 text-gold-400" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>

      <section className="bg-night py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="Booking se guarantee tak" />
          <div className="mt-10"><Steps /></div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={`${s.name} — sawal jawab`} />
        </div>
        <div className="lg:col-span-8"><FaqList faqs={faqs} /></div>
      </section>

      <section className="container-x pb-10">
        <h2 className="h-display text-2xl">{s.name} — Varanasi ke in areas mein</h2>
        <div className="mt-6"><AreaChips /></div>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Aur services" title="Ye bhi karwa sakte hain" />
        <div className="mt-10"><ServicesGrid exclude={s.slug} limit={5} /></div>
      </section>

      <CtaBand title={`${s.name} karwana hai? Aaj hi book kariye.`} />
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
