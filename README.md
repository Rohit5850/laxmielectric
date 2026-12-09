# Laxmi Electric Care (by Laxmi Hardware) — Electrician Booking Website (Varanasi)

Next.js 15 (App Router) + Tailwind CSS v4 + JavaScript (TypeScript nahi). Mobile-first, premium dark + gold design, full local SEO.

## 1. Chalana (local)

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Node 18.18+ chahiye. Deploy ke liye sabse aasan: **Vercel** (GitHub repo connect karo → Deploy).

## 2. Sabse pehle ye badlo — `src/data/site.js`

| Field | Kya daalna hai |
|---|---|
| `name`, `shortName` | Apne business ka naam |
| `url` | Apna domain, jaise `https://www.aapkadomain.in` |
| `phoneDisplay`, `phone`, `whatsapp` | Daal diya: +91 83196 50439 |
| `address` | Shop/office ka pata — Google Business Profile par bhi **bilkul yahi** likhna |
| `googleReviewUrl`, `googleMapsUrl` | Google Business Profile banne ke baad |
| `reviews` | Sirf **asli** Google reviews copy karo (fake reviews se Google penalty lagti hai) |

Rates: `src/data/services.js` (`priceFrom`, `rateCard`). Areas: `src/data/areas.js`. Annual plans: `amcPlans` in `site.js`.

## 3. Website mein kya-kya hai

- **Pages:** Home, Services (13), har service ka page, Areas (38 mohalle), har area ka page (`/electrician-in/lanka` …), Rate List + wiring cost calculator, Booking, 404
- **Booking:** form → WhatsApp par poori details ke saath message (backend ki zaroorat nahi). Mobile par niche sticky Call / WhatsApp / Book bar.
- **Premium design:** Sora + Manrope fonts, logo intro animation (session mein ek baar), scroll animations, glass cards, Unsplash ki HD photos (next/image se AVIF/WebP, lazy load).
- **SEO:**
  - Har page ka alag title, description, keywords, canonical, Open Graph
  - JSON-LD schema: `Electrician` (LocalBusiness), `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`
  - `sitemap.xml`, `robots.txt`, `manifest`, auto OG image
  - 13 service pages + 38 area pages = Varanasi ke 50+ landing pages, aapas mein internal links
  - English + Hinglish + Hindi keywords (`src/data/seo.js`)

## 3b. Dukaan ke aas-paas ka local SEO (Sarnath zone, 221007)

- Naya hub page: `/sarnath-pahariya` ("Electrician & Hardware Shop in Sarnath, Pahariya"), jismein map, pata, dukaan ka saaman aur FAQ hai
- Dukaan ke paas ke 15 mohallon ke page sabse upar rakhe hain: Benipur, Om Nagar Colony, Kashi Enclave, Pahariya, Sarnath, Ashapur, Mawaiya, Akatha, Khajuri, Lalpur, Chandra Chauraha, Ledhupur, Rasoolgarh, Sultanpur, Lamahi
- Har near-area page par dukaan ka map card hai, aur likha hai "dukaan paas hai, seva sabse jaldi"
- Schema: `HardwareStore` (Laxmi Hardware) + `Electrician` (Laxmi Electric Care), dono ka pata aur number ek jaisa, 15 km ka service radius (GeoCircle)
- Home page par "Hamari Dukaan" section mein Google Map aur "Rasta Dekhein" button hai
- Dukaan par jo saaman milta hai uski list `src/app/sarnath-pahariya/page.js` ke `products` mein hai. Apne hisaab se badal lena.
- ⚠️ `site.js` mein `geo` abhi Benipur ka andaza hai. Google Maps par apni dukaan ki pin se exact lat/lng daalna.

## 4. Google par top aane ke liye (ye kaam website ke bahar karne honge)

Koi bhi code akele #1 ki guarantee nahi de sakta. "Electrician near me" jaisi local search mein ranking sabse zyada in cheezon par chalti hai:

1. **Google Business Profile** banao (category: *Electrician*), wahi naam/pata/number jo website par hai. Website link do. Photos daalo.
2. **Reviews:** har kaam ke baad customer se Google review maango. Ye ranking ka sabse bada factor hai.
3. **Google Search Console** mein site add karo → `layout.js` mein `verification` code daalo → `sitemap.xml` submit karo.
4. **Same NAP** (Name-Address-Phone) Justdial, Sulekha, IndiaMART, Facebook par bhi.
5. Har mahine 1–2 naye kaam ki photos aur ek chhota blog/update (jaise "Barsaat se pehle earthing check").
6. Domain lene ke baad site ko HTTPS par chalao (Vercel khud karta hai).

## 5. Photos

Photos Unsplash se hain (free license). Apne asli kaam ki photos lagao to aur bhi bharosa banta hai — `public/images/` mein daalo aur `src/data/services.js` ke `images` mein path badal do (jaise `"/images/meri-wiring.jpg"`).
