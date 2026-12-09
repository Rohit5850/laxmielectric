import { site } from "@/data/site";

export default function manifest() {
  return {
    name: `${site.name} — Electrician in Varanasi`,
    short_name: site.shortName,
    description: "Varanasi mein electrician online book karein.",
    start_url: "/",
    display: "standalone",
    background_color: "#06070b",
    theme_color: "#06070b",
    lang: "en-IN",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
