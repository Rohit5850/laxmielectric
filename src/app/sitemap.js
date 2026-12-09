import { site } from "@/data/site";
import { services } from "@/data/services";
import { areas } from "@/data/areas";

export default function sitemap() {
  const now = new Date();
  const u = (p) => `${site.url}${p}`;
  return [
    { url: u(""), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: u("/sarnath-pahariya"), lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: u("/booking"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: u("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: u("/pricing"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: u("/areas"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.85 })),
    ...areas.map((a) => ({ url: u(`/electrician-in/${a.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.75 })),
  ];
}
