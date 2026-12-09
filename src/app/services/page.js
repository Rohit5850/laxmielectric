import { PageHero, Breadcrumbs } from "@/components/ui";
import { ServicesGrid } from "@/components/sections";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Electrician Services in Varanasi — Wiring, Repair, Installation",
  description:
    "Varanasi mein saari electrical services: house wiring, rewiring, MCB/DB, switch board, fan, light, chandelier, inverter, AC/geyser point, earthing, CCTV, 3-phase aur emergency repair. Rate dekhein aur online book karein.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Varanasi ke liye <span className="text-gold-gradient">saari electrical services</span></>}
        text="Har service ka rate pehle se fixed. Kaam chuniye, details padhiye aur seedha book kariye."
      >
        <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
      </PageHero>
      <section className="container-x pb-10">
        <ServicesGrid headingAs="h3" />
      </section>
      <CtaBand />
    </>
  );
}
