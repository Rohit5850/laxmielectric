import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export const metadata = { title: "Page nahi mila", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80svh] place-items-center pt-24 text-center">
      <div>
        <LogoMark className="mx-auto h-16 w-16" gid="lg-gold-nf" />
        <h1 className="h-display mt-6 text-5xl">Lagta hai yahan bijli chali gayi 🔌</h1>
        <p className="mt-4 text-mist">Ye page nahi mila. Ghar ki wiring hum theek kar denge — ye link nahi!</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-gold">Home par jaayein</Link>
          <Link href="/booking" className="btn-ghost">Booking</Link>
        </div>
      </div>
    </section>
  );
}
