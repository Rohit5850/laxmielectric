import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { PageHero, Breadcrumbs } from "@/components/ui";
import { areas } from "@/data/areas";

export const metadata = {
  title: "Service Areas — Electrician in Every Locality of Varanasi",
  description:
    "Lanka, Assi, Bhelupur, Sigra, Godowlia, Cantt, Shivpur, Pandeypur, Sarnath, BLW, Ramnagar samet Varanasi ke har mohalle mein electrician aur house wiring service.",
  alternates: { canonical: "/areas" },
};

const groups = [
  ["near", "Hamari dukaan ke paas — Sarnath zone (221007)"],
  ["old-city", "Purana Shahar & Ghat"],
  ["mixed", "Shahar ka Beech"],
  ["colony", "Colonies"],
  ["outskirts", "Bahari Ilaake"],
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title={<>Varanasi ke <span className="text-gold-gradient">{areas.length}+ mohallon</span> mein seva</>}
        text="Apna area chuniye — har area ka rate same, guarantee same."
      >
        <Breadcrumbs items={[{ name: "Areas", href: "/areas" }]} />
      </PageHero>
      <section className="container-x space-y-14 pb-10">
        {groups.map(([type, label]) => (
          <div key={type}>
            <h2 className="h-display text-2xl">{label}</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {areas.filter((a) => a.type === type).map((a, i) => (
                <Reveal as="li" key={a.slug} delay={(i % 4) * 50}>
                  <Link href={`/electrician-in/${a.slug}`} className="card card-hover group flex items-center justify-between p-5">
                    <span>
                      <span className="block font-display font-semibold">Electrician in {a.name}</span>
                      <span className="text-xs text-mist">{a.hindi}{a.landmark ? ` · ${a.landmark}` : ""}</span>
                    </span>
                    <Icon name="arrow" className="h-4 w-4 text-gold-400 transition group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <CtaBand title="Aapka area list mein nahi? Phir bhi call kariye." text="Varanasi shahar aur aas-paas ke zyadatar ilaakon mein hum seva dete hain." />
    </>
  );
}
