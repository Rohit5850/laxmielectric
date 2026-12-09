import Link from "next/link";
import Icon from "./Icon";
import { breadcrumbSchema } from "@/lib/schema";

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function SectionHeading({ eyebrow, title, text, align = "left", as: H = "h2" }) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
          {eyebrow}
        </span>
      )}
      <H className="h-display mt-5 text-3xl leading-[1.08] sm:text-4xl lg:text-5xl">{title}</H>
      {text && <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{text}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-xs text-mist">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.href} className="flex items-center gap-1.5">
              {i > 0 && <Icon name="chevron" className="h-3 w-3 -rotate-90 opacity-50" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-snow/80">{it.name}</span>
              ) : (
                <Link href={it.href} className="hover:text-gold-300">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-surface/60">
      {faqs.map((f, i) => (
        <details key={f.q} className="group px-5 sm:px-7" open={i === 0}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left font-display text-[15px] font-semibold sm:text-lg">
            <h3>{f.q}</h3>
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-gold-400 transition duration-300 group-open:rotate-45 group-open:bg-gold-400 group-open:text-ink">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="pb-6 pr-10 text-[15px] leading-relaxed text-mist">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gold-500/15 blur-[120px]" />
      <div className="container-x relative">
        {children}
        <div className="mt-6">
          <SectionHeading eyebrow={eyebrow} title={title} text={text} as="h1" />
        </div>
      </div>
    </section>
  );
}
