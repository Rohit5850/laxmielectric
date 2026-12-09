import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHeading } from "./ui";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import { site, promises, amcPlans } from "@/data/site";

export function ServicesGrid({ limit, exclude, headingAs = "h2" }) {
  const list = services.filter((s) => s.slug !== exclude).slice(0, limit || services.length);
  const featured = list.slice(0, 2);
  const rest = list.slice(2);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {featured.map((s, i) => (
          <Reveal key={s.slug} delay={i * 80}>
            <Link href={`/services/${s.slug}`} className="group relative block h-80 overflow-hidden rounded-3xl border border-line sm:h-96">
              <Image src={s.image} alt={`${s.name} — electrician in Varanasi`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/0" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="eyebrow !bg-ink/60 backdrop-blur">{s.hindi}</span>
                {headingAs === "h2" ? (
                  <h3 className="h-display mt-3 text-2xl sm:text-3xl">{s.name}</h3>
                ) : (
                  <h2 className="h-display mt-3 text-2xl sm:text-3xl">{s.name}</h2>
                )}
                <p className="mt-2 max-w-md text-sm text-snow/75">{s.short}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gold-300">₹{s.priceFrom} {s.unit} se</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-400 text-ink transition group-hover:translate-x-1">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 70}>
            <Link href={`/services/${s.slug}`} className="card card-hover group flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/20 bg-gold-400/10 text-gold-300 transition group-hover:bg-gold-400 group-hover:text-ink">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <Icon name="arrow" className="h-4 w-4 -rotate-45 text-mist transition group-hover:rotate-0 group-hover:text-gold-300" />
              </div>
              {headingAs === "h2" ? (
                <h3 className="mt-6 font-display text-lg font-semibold">{s.name}</h3>
              ) : (
                <h2 className="mt-6 font-display text-lg font-semibold">{s.name}</h2>
              )}
              <p className="text-xs font-medium text-gold-300/80">{s.hindi}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{s.short}</p>
              <p className="mt-5 border-t border-line pt-4 text-sm">
                <span className="text-mist">Shuru </span>
                <span className="font-semibold text-snow">₹{s.priceFrom}</span>
                <span className="text-mist"> {s.unit}</span>
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function PromiseGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {promises.map((p, i) => (
        <Reveal key={p.title} delay={(i % 3) * 80} className="card card-hover relative overflow-hidden p-7">
          <span className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gold-400/10 blur-2xl" />
          <Icon name={p.icon} className="h-7 w-7 text-gold-400" />
          <h3 className="mt-6 font-display text-xl font-semibold">{p.title}</h3>
          <p className="mt-1 text-sm font-medium text-gold-200/80">{p.hindi}</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">{p.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps() {
  const steps = [
    ["Online ya call se book", "Kaam, area aur time slot chuniye. 15 minute mein WhatsApp par confirm."],
    ["Electrician aapke ghar", "Verified electrician tay slot mein pahunchega, jaanch karke likhit rate batayega."],
    ["Kaam, test aur guarantee", "Aapki haan ke baad kaam, poori testing, safai — aur 30 din ki guarantee."],
  ];
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map(([t, d], i) => (
        <Reveal as="li" key={t} delay={i * 100} className="card relative p-7">
          <span className="font-display text-6xl font-bold text-white/[0.06]">0{i + 1}</span>
          <h3 className="-mt-4 font-display text-xl font-semibold">{t}</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{d}</p>
          {i < 2 && <span className="absolute top-1/2 -right-3 hidden h-px w-6 bg-gold-400/40 md:block" />}
        </Reveal>
      ))}
    </ol>
  );
}

export function AmcPlans() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {amcPlans.map((p, i) => (
        <Reveal
          key={p.name}
          delay={i * 90}
          className={`relative flex flex-col rounded-3xl p-7 sm:p-8 ${
            p.highlight
              ? "border border-gold-400/50 bg-gradient-to-b from-gold-400/15 to-surface shadow-[0_30px_80px_-30px_rgba(245,192,68,0.45)]"
              : "card"
          }`}
        >
          {p.highlight && (
            <span className="absolute -top-3 left-7 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold tracking-wider text-ink uppercase">
              Sabse Popular
            </span>
          )}
          <h3 className="font-display text-xl font-semibold">{p.name}</h3>
          <p className="mt-1 text-sm text-mist">{p.for}</p>
          <p className="mt-6 flex items-baseline gap-1">
            <span className="h-display text-5xl">₹{p.price.toLocaleString("en-IN")}</span>
            <span className="text-mist">/{p.period}</span>
          </p>
          <ul className="mt-6 flex-1 space-y-3 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2.4} />
                <span className="text-snow/85">{f}</span>
              </li>
            ))}
          </ul>
          <Link href={`/booking?plan=${encodeURIComponent(p.name)}`} className={`mt-8 ${p.highlight ? "btn-gold" : "btn-ghost"}`}>
            Plan Lein
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function AreaChips({ exclude, list }) {
  const items = (list || areas).filter((a) => a.slug !== exclude);
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((a) => (
        <li key={a.slug}>
          <Link
            href={`/electrician-in/${a.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-snow/85 transition hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-200"
          >
            <Icon name="pin" className="h-3.5 w-3.5 text-gold-400" />
            {a.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Reviews() {
  if (site.reviews.length) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {site.reviews.map((r, i) => (
          <Reveal key={i} delay={(i % 3) * 80} className="card p-7">
            <div className="flex gap-0.5 text-gold-400">
              {Array.from({ length: 5 }).map((_, k) => (
                <Icon key={k} name="star" className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-snow/90">“{r.text}”</blockquote>
            <p className="mt-5 text-sm font-semibold">{r.name}</p>
            <p className="text-xs text-mist">{r.area}, Varanasi · {r.service}</p>
          </Reveal>
        ))}
      </div>
    );
  }
  return (
    <Reveal className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
      <div>
        <h3 className="h-display text-2xl">Kaam ke baad, aapka review hi hamari pehchaan</h3>
        <p className="mt-2 max-w-xl text-mist">
          Har kaam ke baad hum aapse Google par sachcha review dene ki request karte hain — taaki Varanasi ke doosre log bhi sahi electrician chun sakein.
        </p>
      </div>
      {site.googleReviewUrl ? (
        <a href={site.googleReviewUrl} target="_blank" rel="noopener" className="btn-gold shrink-0">Google Reviews Dekhein</a>
      ) : (
        <Link href="/booking" className="btn-gold shrink-0">Pehli Booking Karein</Link>
      )}
    </Reveal>
  );
}
