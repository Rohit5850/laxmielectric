import Link from "next/link";
import Icon, { WhatsAppIcon } from "./Icon";
import { site } from "@/data/site";

export default function FloatingActions() {
  const msg = encodeURIComponent(`Namaste ${site.name}, mujhe electrician chahiye.`);
  return (
    <>
      {/* Mobile: niche sticky bar — sabse zyada booking yahin se aati hai */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-[auto_auto_1fr] gap-2">
          <a href={`tel:${site.phone}`} aria-label="Call karein" className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-gold-300">
            <Icon name="phone" />
          </a>
          <a href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noopener" aria-label="WhatsApp karein" className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white">
            <WhatsAppIcon className="h-6 w-6" />
          </a>
          <Link href="/booking" className="btn-gold h-12 !rounded-2xl">
            <Icon name="calendar" className="h-4 w-4" /> Electrician Book Karein
          </Link>
        </div>
      </div>

      {/* Desktop: WhatsApp bubble */}
      <a
        href={`https://wa.me/${site.whatsapp}?text=${msg}`}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp par baat karein"
        className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/50 transition hover:scale-105 lg:grid"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </>
  );
}
