import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { site } from "@/data/site";
import { images } from "@/data/services";

export default function CtaBand({ title = "Bijli ka koi bhi kaam ho — bas ek call kariye.", text }) {
  return (
    <section className="container-x py-16 sm:py-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-gold-400/20 px-6 py-14 sm:px-14 sm:py-20">
        <Image src={images.varanasiGhat} alt="Varanasi ke ghat — Laxmi Electric Care poore Varanasi mein seva deta hai" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-gold-500/25 blur-[100px]" />
        <div className="relative max-w-2xl">
          <h2 className="h-display text-3xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 text-base text-snow/75 sm:text-lg">
            {text || "Aaj book kariye, aapke chune hue time par verified electrician aapke darwaze par. Varanasi ke har mohalle mein."}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className="btn-gold">
              Abhi Book Karein <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <a href={`tel:${site.phone}`} className="btn-ghost">
              <Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
