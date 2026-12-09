import Link from "next/link";
import PriceCalculator from "@/components/PriceCalculator";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { PageHero, Breadcrumbs, SectionHeading } from "@/components/ui";
import { AmcPlans } from "@/components/sections";
import { rateCard, visitCharge } from "@/data/services";

export const metadata = {
  title: "Electrician Rate List Varanasi 2026 — Wiring Cost per sq.ft",
  description: `Varanasi electrician rate list: visiting charge ₹${visitCharge}, switch ₹79, fan fitting ₹149, MCB ₹149, nayi wiring ₹22/sq.ft se. Ghar ki wiring ka kharcha calculator se nikaliye.`,
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Rate List"
        title={<>Saaf rate, <span className="text-gold-gradient">koi chhupa charge nahi</span></>}
        text={`Saare rate labour ke hain, "se shuru". Material alag. Visiting charge ₹${visitCharge} — kaam karwane par final bill mein adjust.`}
      >
        <Breadcrumbs items={[{ name: "Rate List", href: "/pricing" }]} />
      </PageHero>

      <section className="container-x pb-20">
        <h2 className="sr-only">Wiring cost calculator</h2>
        <PriceCalculator />
      </section>

      <section className="container-x pb-20">
        <SectionHeading eyebrow="Rate Card" title="Varanasi electrician rate list" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rateCard.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 70} className="card p-6">
              <h3 className="font-display text-lg font-semibold text-gold-300">{g.group}</h3>
              <table className="mt-4 w-full text-sm">
                <tbody className="divide-y divide-line">
                  {g.items.map(([name, price, unit]) => (
                    <tr key={name}>
                      <th scope="row" className="py-3 pr-3 text-left font-normal text-snow/85">{name}</th>
                      <td className="py-3 text-right whitespace-nowrap">
                        <span className="font-semibold">₹{price}</span> <span className="text-xs text-mist">{unit}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-mist">
          Raat 10 baje ke baad emergency visit par extra charge lagta hai jo pehle hi bataya jaata hai.{" "}
          <Link href="/booking" className="text-gold-300 hover:underline">Booking karein →</Link>
        </p>
      </section>

      <section className="bg-night py-20">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Annual Plans" title="Saal bhar ke liye ek baar" />
          <div className="mt-12"><AmcPlans /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
