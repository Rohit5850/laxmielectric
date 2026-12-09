"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon, { WhatsAppIcon } from "./Icon";
import { site, timeSlots } from "@/data/site";
import { services } from "@/data/services";
import { areas } from "@/data/areas";

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

// Hero ke andar chhota form — booking page par le jaata hai
export function QuickBook() {
  const router = useRouter();
  const [service, setService] = useState("");
  const [area, setArea] = useState("");

  const go = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (service) p.set("service", service);
    if (area) p.set("area", area);
    router.push(`/booking${p.toString() ? `?${p}` : ""}`);
  };

  return (
    <form onSubmit={go} className="card grid gap-3 p-3 sm:grid-cols-[1fr_1fr_auto] sm:rounded-full sm:p-2">
      <label className="sr-only" htmlFor="qb-service">Kaam chuniye</label>
      <select id="qb-service" value={service} onChange={(e) => setService(e.target.value)} className="field sm:!rounded-full sm:!border-0 sm:!bg-transparent">
        <option value="">Kya kaam hai?</option>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>{s.name}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor="qb-area">Mohalla chuniye</label>
      <select id="qb-area" value={area} onChange={(e) => setArea(e.target.value)} className="field sm:!rounded-full sm:!border-0 sm:!border-l sm:!border-white/10 sm:!bg-transparent">
        <option value="">Aapka area (Varanasi)</option>
        {areas.map((a) => (
          <option key={a.slug} value={a.slug}>{a.name}</option>
        ))}
      </select>
      <button type="submit" className="btn-gold">
        Book Karein <Icon name="arrow" className="h-4 w-4" />
      </button>
    </form>
  );
}

export default function BookingForm({ defaultService = "", defaultArea = "", defaultNote = "" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: defaultService,
    area: defaultArea,
    address: "",
    date: "",
    slot: "",
    note: defaultNote,
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Apna naam likhiye";
    const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Sahi 10 digit mobile number daaliye";
    if (!form.service) e.service = "Kaam chuniye";
    if (!form.area) e.area = "Area chuniye";
    if (!form.slot) e.slot = "Time slot chuniye";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const svc = services.find((s) => s.slug === form.service);
    const ar = areas.find((a) => a.slug === form.area);
    const lines = [
      `🔌 *Nayi Booking — ${site.name}*`,
      ``,
      `👤 Naam: ${form.name.trim()}`,
      `📞 Mobile: ${form.phone.trim()}`,
      `🛠️ Kaam: ${svc ? svc.name : form.service}`,
      `📍 Area: ${ar ? ar.name : form.area}, Varanasi`,
      form.address && `🏠 Pata: ${form.address.trim()}`,
      `📅 Din: ${form.date || "Jaldi se jaldi"}`,
      `⏰ Slot: ${form.slot}`,
      form.note && `📝 Note: ${form.note.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    setDone(true);
  };

  if (done) {
    return (
      <div className="card p-8 text-center sm:p-12">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-400 text-ink">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
        </div>
        <h2 className="h-display mt-6 text-2xl sm:text-3xl">Booking request bhej di gayi!</h2>
        <p className="mx-auto mt-3 max-w-md text-mist">
          WhatsApp par message send kar dijiye. Hamari team 15 minute ke andar confirm karegi. Jaldi ho to seedha call karein.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`tel:${site.phone}`} className="btn-gold">
            <Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}
          </a>
          <button type="button" onClick={() => setDone(false)} className="btn-ghost">
            Ek aur booking
          </button>
        </div>
      </div>
    );
  }

  const Err = ({ k }) =>
    errors[k] ? <p className="mt-1.5 text-xs font-medium text-red-300" role="alert">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="card grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
      <div>
        <label htmlFor="b-name" className="mb-2 block text-sm font-semibold">Aapka naam *</label>
        <input id="b-name" className="field" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Jaise: Rahul Mishra" />
        <Err k="name" />
      </div>
      <div>
        <label htmlFor="b-phone" className="mb-2 block text-sm font-semibold">Mobile number *</label>
        <input id="b-phone" className="field" type="tel" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="10 digit number" />
        <Err k="phone" />
      </div>
      <div>
        <label htmlFor="b-service" className="mb-2 block text-sm font-semibold">Kya kaam karwana hai? *</label>
        <select id="b-service" className="field" value={form.service} onChange={set("service")}>
          <option value="">Kaam chuniye</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name} — {s.hindi}</option>
          ))}
          <option value="other">Kuch aur / samajh nahi aa raha</option>
        </select>
        <Err k="service" />
      </div>
      <div>
        <label htmlFor="b-area" className="mb-2 block text-sm font-semibold">Area / Mohalla *</label>
        <select id="b-area" className="field" value={form.area} onChange={set("area")}>
          <option value="">Area chuniye</option>
          {areas.map((a) => (
            <option key={a.slug} value={a.slug}>{a.name}</option>
          ))}
          <option value="other-varanasi">Varanasi mein kahin aur</option>
        </select>
        <Err k="area" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="b-address" className="mb-2 block text-sm font-semibold">Ghar ka pata <span className="font-normal text-mist">(optional)</span></label>
        <input id="b-address" className="field" autoComplete="street-address" value={form.address} onChange={set("address")} placeholder="Makaan no., gali, landmark" />
      </div>
      <div>
        <label htmlFor="b-date" className="mb-2 block text-sm font-semibold">Kis din?</label>
        <input id="b-date" type="date" min={todayISO()} className="field [color-scheme:dark]" value={form.date} onChange={set("date")} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 block text-sm font-semibold">Time slot *</legend>
        <div className="flex flex-wrap gap-2">
          {timeSlots.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="slot" value={t} checked={form.slot === t} onChange={set("slot")} className="peer sr-only" />
              <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm transition peer-checked:border-gold-400 peer-checked:bg-gold-400 peer-checked:font-semibold peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-gold-400 hover:border-gold-400/50">
                {t}
              </span>
            </label>
          ))}
        </div>
        <Err k="slot" />
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="b-note" className="mb-2 block text-sm font-semibold">Problem thoda batayein <span className="font-normal text-mist">(optional)</span></label>
        <textarea id="b-note" rows={3} className="field resize-none" value={form.note} onChange={set("note")} placeholder="Jaise: 2 kamron ki wiring, MCB baar-baar trip ho raha hai..." />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-mist">
          <Icon name="shield" className="h-4 w-4 text-gold-400" /> Visiting charge ₹99 — kaam karwane par adjust.
        </p>
        <button type="submit" className="btn-gold sm:min-w-64">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp par Booking Confirm
        </button>
      </div>
    </form>
  );
}
