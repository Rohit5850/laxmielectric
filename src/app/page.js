import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { QuickBook } from "@/components/BookingForm";
import { SectionHeading, FaqList, JsonLd } from "@/components/ui";
import { ServicesGrid, PromiseGrid, Steps, AmcPlans, AreaChips, Reviews } from "@/components/sections";
import { services, images, visitCharge } from "@/data/services";
import { areas, nearAreas } from "@/data/areas";
import ShopCard from "@/components/ShopCard";
import { site } from "@/data/site";
import { homeFaqs, popularSearches } from "@/data/seo";
import { faqSchema } from "@/lib/schema";

export const metadata = {
  alternates: { canonical: "/" },
};

const stats = [
  [`₹${visitCharge}`, "Visiting charge"],
  ["30 din", "Service guarantee"],
  [`${areas.length}+`, "Mohalle covered"],
  ["24x7", "Emergency seva"],
];

export default function HomePage() {
  const topAreas = [...nearAreas.slice(0, 9), ...areas.filter((a) => !a.near).slice(0, 5)];
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative isolate overflow-hidden pt-24 sm:pt-28 lg:min-h-[100svh] lg:pt-32">
        <div className="absolute inset-0 -z-10 lg:left-[46%]">
          <Image
            src={images.heroElectrician}
            alt="Varanasi mein ghar ki wiring karta hua professional electrician"
            fill
            priority
            sizes="(min-width:1024px) 54vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink lg:bg-gradient-to-r lg:from-ink lg:via-ink/40 lg:to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="absolute -top-32 -left-32 -z-10 h-[520px] w-[520px] rounded-full bg-gold-500/20 blur-[140px]" />

        <div className="container-x grid items-center gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
                </span>
                Varanasi · Online Booking Open
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="h-display mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">
                Electrician in Varanasi —{" "}
                <span className="text-gold-gradient">ghar ki har wiring,</span> ek call par.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-snow/75 sm:text-lg">
                Naye ghar ki concealed wiring se lekar switch, fan, MCB, inverter aur 24x7 emergency repair tak — fixed rate,
                verified electrician aur 30 din ki guarantee. Benipur Chauraha, Sarnath se — Pahariya, Ashapur, Akatha se lekar poore Banaras tak.
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-8 max-w-2xl">
              <QuickBook />
            </Reveal>
            <Reveal delay={320} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-snow/80">
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 font-semibold hover:text-gold-300">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                {site.phoneDisplay}
              </a>
              {["Likhit quote", "ISI material", "Verified team"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Icon name="check" className="h-4 w-4 text-gold-400" strokeWidth={2.5} /> {t}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <Reveal delay={300} className="relative ml-auto w-fit animate-float">
              <div className="card w-72 p-5 shadow-2xl shadow-black/50">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-400 text-ink">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">30 din guarantee</p>
                    <p className="text-xs text-mist">Har kaam par, likhit mein</p>
                  </div>
                </div>
                <div className="mt-4 h-px bg-line" />
                <p className="mt-4 text-xs text-mist">Nayi concealed wiring</p>
                <p className="font-display text-2xl font-semibold">₹22<span className="text-sm text-mist">/sq.ft se</span></p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="container-x relative pb-10">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
            {stats.map(([v, l]) => (
              <div key={l} className="bg-ink/80 p-5 backdrop-blur sm:p-6">
                <dt className="text-xs text-mist">{l}</dt>
                <dd className="h-display mt-1 text-2xl text-gold-gradient sm:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="relative overflow-hidden border-y border-line bg-night py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-lg font-medium text-snow/70">
              {s.name}
              <Icon name="bolt" className="h-4 w-4 text-gold-400" />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── SERVICES ───────── */}
      <section className="container-x py-20 sm:py-28" id="services">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Hamari Services"
            title={<>Bijli ka har kaam, <span className="text-gold-gradient">ek hi team se</span></>}
            text="Chhoti repair ho ya poore makaan ki wiring — Varanasi ke ghar, dukaan aur office ke liye saari electrical services."
          />
          <Link href="/services" className="btn-ghost shrink-0">Saari services <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12">
          <ServicesGrid limit={8} />
        </div>
      </section>

      {/* ───────── WHY US ───────── */}
      <section className="relative overflow-hidden bg-night py-20 sm:py-28">
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="container-x relative">
          <SectionHeading
            align="center"
            eyebrow="Kyun Laxmi Electric?"
            title={<>Local mistri ki keemat, <span className="text-gold-gradient">company jaisa bharosa</span></>}
            text="Varanasi mein electrician dhoondhna aasan hai — bharosemand electrician dhoondhna mushkil. Isliye humne apne vaade likh kar rakhe hain."
          />
          <div className="mt-14">
            <PromiseGrid />
          </div>
        </div>
      </section>

      {/* ───────── HOW IT WORKS ───────── */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Booking kaise karein"
              title="3 aasan step. Na intezaar, na mol-bhaav."
              text="Online booking kariye ya call — electrician aapke chune hue slot mein pahunchega."
            />
            <div className="relative mt-10 hidden h-72 overflow-hidden rounded-3xl border border-line lg:block">
              <Image src={images.panelTesting} alt="Electrician multimeter se MCB panel ki testing karte hue" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-24">
            <Steps />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/booking" className="btn-gold">Abhi Book Karein</Link>
              <Link href="/pricing" className="btn-ghost">Rate list dekhein</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── AMC ───────── */}
      <section className="relative bg-night py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Saal bhar ki tension khatam"
            title={<>Ghar Suraksha <span className="text-gold-gradient">Annual Plans</span></>}
            text="Ek baar plan lijiye — saal bhar safety check-up, free chhoti repair aur priority booking."
          />
          <div className="mt-14">
            <AmcPlans />
          </div>
        </div>
      </section>

      {/* ───────── VARANASI AREAS ───────── */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative order-last h-[420px] overflow-hidden rounded-[2rem] border border-line lg:order-first lg:h-[560px]">
            <Image src={images.varanasiAarti} alt="Kashi ki Ganga aarti — Varanasi ke har mohalle mein electrician seva" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 card p-5">
              <p className="font-display text-lg font-semibold">Kashi ke purane makaan bhi, naye flat bhi</p>
              <p className="mt-1 text-sm text-mist">Tang galiyon mein bhi saaman ke saath pahunchte hain.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Service Areas"
              title={<>Varanasi ke <span className="text-gold-gradient">har mohalle mein</span></>}
              text="Hamari dukaan Benipur Chauraha, Sarnath par hai — Sarnath, Pahariya, Ashapur, Akatha mein sabse jaldi. Saath hi Lanka, Sigra, Bhelupur, Cantt, Shivpur samet poore Banaras mein."
            />
            <div className="mt-8">
              <AreaChips list={topAreas} />
            </div>
            <Link href="/areas" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200">
              Saare {areas.length} areas dekhein <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── SHOP / LOCAL ───────── */}
      <section className="container-x pb-20 sm:pb-28" id="dukaan">
        <ShopCard />
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist">
          <span>Dukaan ke paas:</span>
          {nearAreas.slice(0, 8).map((a) => (
            <Link key={a.slug} href={`/electrician-in/${a.slug}`} className="text-snow/80 hover:text-gold-300">Electrician in {a.name}</Link>
          ))}
          <Link href="/sarnath-pahariya" className="font-semibold text-gold-300">Sarnath–Pahariya page →</Link>
        </div>
      </section>

      {/* ───────── REVIEWS ───────── */}
      <section className="container-x pb-20 sm:pb-28">
        <SectionHeading eyebrow="Customers" title="Varanasi ke log kya kehte hain" />
        <div className="mt-10">
          <Reviews />
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="scroll-mt-24 bg-night py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title="Aksar puchhe jaane wale sawal"
              text="Koi aur sawal? WhatsApp kariye — 15 minute mein jawab."
            />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
        <JsonLd data={faqSchema(homeFaqs)} />
      </section>

      <CtaBand />

      {/* ───────── SEO: popular searches ───────── */}
      <section className="container-x pb-10">
        <h2 className="font-display text-sm font-semibold tracking-wider text-mist uppercase">
          Varanasi mein log ye bhi search karte hain
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {popularSearches.map(([label, href]) => (
            <li key={label}>
              <Link href={href} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-xs text-mist transition hover:border-gold-400/40 hover:text-snow">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
