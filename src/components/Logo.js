import { site } from "@/data/site";

export function LogoMark({ className = "h-9 w-9", draw = false, gid = "lg-gold" }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} ${draw ? "logo-draw" : ""}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2c7" />
          <stop offset=".45" stopColor="#f5c044" />
          <stop offset="1" stopColor="#c98410" />
        </linearGradient>
      </defs>
      <polygon
        points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
        fill="none"
        stroke={`url(#${gid})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        className="bolt"
        d="M26.5 11 15.5 26.5h7.5L21 37l11.5-15.5H25l1.5-10.5Z"
        fill={`url(#${gid})`}
        stroke={`url(#${gid})`}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className = "", gid = "lg-gold-h" }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark gid={gid} />
      <span className="leading-none">
        <span className="block font-display text-[17px] font-semibold tracking-tight text-snow">
          {site.shortName}
          <span className="text-gold-400">.</span>
        </span>
        <span className="mt-1 hidden text-[10px] sm:block font-semibold tracking-[0.22em] text-mist uppercase">
          Varanasi · Since {site.foundingYear}
        </span>
      </span>
    </span>
  );
}

// Pehli visit par logo animation (session mein ek hi baar). Pure CSS — page load slow nahi hota.
export function LogoIntro() {
  return (
    <div
      id="intro"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-ink"
      style={{ animation: "introOut .7s 1.5s cubic-bezier(.7,0,.3,1) forwards" }}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-gold-400/30 blur-2xl" />
          <LogoMark className="relative h-20 w-20" draw gid="lg-gold-intro" />
        </div>
        <p
          className="font-display text-sm font-semibold tracking-[0.35em] text-gold-200 uppercase opacity-0"
          style={{ animation: "fadeUp .7s .7s forwards" }}
        >
          {site.shortName}
        </p>
      </div>
      <style>{`
        @keyframes introOut { to { opacity: 0; visibility: hidden; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: none; } }
        .no-intro #intro { display: none; }
        @media (prefers-reduced-motion: reduce) { #intro { display: none; } }
      `}</style>
    </div>
  );
}
