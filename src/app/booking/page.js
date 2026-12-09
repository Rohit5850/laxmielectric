import BookingForm from "@/components/BookingForm";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import { PageHero, Breadcrumbs } from "@/components/ui";
import { site, amcPlans } from "@/data/site";
import { getService } from "@/data/services";
import { getArea } from "@/data/areas";

export const metadata = {
  title: "Book Electrician Online in Varanasi — 2 Minute Booking",
  description:
    "Varanasi mein electrician online book karein — kaam, area aur time slot chuniye, booking WhatsApp par confirm. Call bhi kar sakte hain. 24x7 emergency seva.",
  alternates: { canonical: "/booking" },
};

export default async function BookingPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const service = typeof sp.service === "string" && getService(sp.service) ? sp.service : "";
  const area = typeof sp.area === "string" && getArea(sp.area) ? sp.area : "";
  const plan = amcPlans.find((p) => p.name === sp.plan);
  const note = plan ? `Mujhe "${plan.name}" annual plan (₹${plan.price}/saal) lena hai.` : "";

  return (
    <>
      <PageHero
        eyebrow="Online Booking"
        title={<>Electrician book kariye — <span className="text-gold-gradient">2 minute mein</span></>}
        text="Form bhariye, booking WhatsApp par confirm hogi. Jaldi ho to seedha call kariye."
      >
        <Breadcrumbs items={[{ name: "Booking", href: "/booking" }]} />
      </PageHero>

      <section className="container-x grid gap-8 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <BookingForm defaultService={service} defaultArea={area} defaultNote={note} />
        </div>
        <aside className="space-y-4 lg:col-span-4">
          <a href={`tel:${site.phone}`} className="card card-hover flex items-center gap-4 p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-400 text-ink"><Icon name="phone" /></span>
            <span>
              <span className="block text-sm text-mist">Seedha call kariye</span>
              <span className="font-display text-lg font-semibold">{site.phoneDisplay}</span>
            </span>
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="card card-hover flex items-center gap-4 p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white"><WhatsAppIcon className="h-6 w-6" /></span>
            <span>
              <span className="block text-sm text-mist">WhatsApp par photo bhejiye</span>
              <span className="font-display text-lg font-semibold">Problem dikhaiye, rate jaaniye</span>
            </span>
          </a>
          <div className="card p-6">
            <p className="flex items-center gap-2 font-semibold"><Icon name="clock" className="h-4 w-4 text-gold-400" /> Samay</p>
            <p className="mt-2 text-sm text-mist">{site.hoursDisplay}</p>
            <p className="mt-5 flex items-center gap-2 font-semibold"><Icon name="pin" className="h-4 w-4 text-gold-400" /> Pata</p>
            <p className="mt-2 text-sm text-mist">{site.address.street}, {site.address.locality}, {site.address.region}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
