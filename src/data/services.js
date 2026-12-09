// Rates "se shuru" hain — apne hisaab se badal lo. Labour only, material alag.
const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroElectrician: img("photo-1621905251189-08b45d6a269e", 2000),
  panelTesting: img("photo-1758101755915-462eddc23f57"),
  breakerBox: img("photo-1544724569-5f546fd6f2b5"),
  wiresSwitchBox: img("photo-1635335874521-7987db781153"),
  handsWires: img("photo-1682345262055-8f95f3c513ea"),
  screwdriverPanel: img("photo-1660330589693-99889d60181e"),
  pendantLights: img("photo-1515948725-edac7b5bb0fc"),
  chandelierRoom: img("photo-1642976975710-1d8890dbf5ab"),
  livingRoom: img("photo-1666585607888-3f6fe0b323d8"),
  varanasiGhat: img("photo-1561359313-0639aad49ca6", 2000),
  varanasiAarti: img("photo-1627894483216-2138af692e32"),
};

export const services = [
  {
    slug: "house-wiring",
    name: "Complete House Wiring",
    hindi: "Naye ghar ki poori wiring",
    icon: "home",
    image: images.wiresSwitchBox,
    priceFrom: 22,
    unit: "per sq.ft",
    short:
      "Naye makaan ki concealed wiring — conduit, point layout, DB, earthing sab ek package mein.",
    intro:
      "Naya ghar ban raha hai? Lintel padne se pehle hi hum aapke saath baith kar har kamre ka point layout banate hain — kahan switch board, kahan AC point, kahan geyser, kahan TV aur kitchen ke heavy points. Phir PVC conduit, FR/FRLS wire, alag-alag circuit ke MCB aur pakki earthing ke saath poori concealed wiring karte hain.",
    includes: [
      "Ghar ka electrical point layout aur load planning",
      "Deewar aur chhat mein PVC conduit laying",
      "FR/FRLS copper wire (1, 1.5, 2.5, 4 sq.mm load ke hisaab se)",
      "Kamre-wise alag circuit aur MCB/RCCB wala DB",
      "Pipe ya plate earthing aur testing",
      "Switch board, socket, light aur fan point fitting",
      "Kaam ke baad poora safety test aur wiring diagram",
    ],
    faqs: [
      {
        q: "Varanasi mein ghar ki poori wiring ka kitna kharcha aata hai?",
        a: "Labour ka rate lagbhag ₹22 per sq.ft se shuru hota hai. Material (wire, pipe, switch, MCB) brand ke hisaab se alag hota hai. Site visit ke baad hum likhit quote dete hain.",
      },
      {
        q: "Wiring kab shuru karni chahiye?",
        a: "Concealed wiring ka conduit chhat dhalai (lintel/slab) ke waqt aur plaster se pehle daalna sabse sahi hai. Isliye construction shuru hote hi humse baat karein.",
      },
      {
        q: "Kaun sa wire use karte ho?",
        a: "Hum ISI mark wale FR/FRLS copper wire hi lagate hain. Aap chahein to Polycab, Havells, Finolex jaise brand khud bhi chun sakte hain.",
      },
    ],
    keywords: [
      "house wiring in varanasi",
      "concealed wiring varanasi",
      "new house wiring cost varanasi",
      "ghar ki wiring varanasi",
      "makaan ki wiring",
      "electrical contractor for house in varanasi",
    ],
  },
  {
    slug: "rewiring",
    name: "Old House Rewiring",
    hindi: "Purane ghar ki nayi wiring",
    icon: "refresh",
    image: images.handsWires,
    priceFrom: 18,
    unit: "per sq.ft",
    short:
      "Purani aluminium ya kamzor wiring badal kar nayi, surakshit copper wiring — kam tod-phod ke saath.",
    intro:
      "Kashi ke purane makaanon mein aksar 20–30 saal purani wiring hoti hai — garam hote switch, baar-baar trip, aur aluminium ke taar. Hum pehle poore ghar ki jaanch karte hain, phir kam se kam tod-phod ke saath purani pipe mein naya taar kheench kar ya zaroorat par casing-capping se poori rewiring karte hain.",
    includes: [
      "Purani wiring ki free jaanch aur report",
      "Aluminium/kharab wire hata kar copper wire",
      "Purane fuse box ki jagah MCB + RCCB DB",
      "Earthing check aur nayi earthing (agar zaroori ho)",
      "Kam tod-phod — jahan ho sake purani pipe ka use",
      "Kaam ke baad safai",
    ],
    faqs: [
      {
        q: "Kaise pata chale ki rewiring ki zaroorat hai?",
        a: "Agar switch garam hote hain, baar-baar MCB trip hota hai, jalne ki smell aati hai, ya wiring 20 saal se purani hai to rewiring karwa leni chahiye.",
      },
      {
        q: "Kya poori deewar todni padegi?",
        a: "Zyadatar nahi. Agar purani conduit theek hai to usi mein naya wire kheench dete hain. Warna sundar casing-capping ka option bhi hai.",
      },
    ],
    keywords: [
      "rewiring in varanasi",
      "old house rewiring varanasi",
      "purane ghar ki wiring",
      "wiring change karwana hai varanasi",
    ],
  },
  {
    slug: "mcb-db-installation",
    name: "MCB, RCCB & DB Board",
    hindi: "MCB aur distribution board",
    icon: "panel",
    image: images.breakerBox,
    priceFrom: 149,
    unit: "per MCB",
    short:
      "Fuse ki jagah MCB, naya DB board, RCCB/ELCB — shock aur short circuit se ghar ki suraksha.",
    intro:
      "MCB baar-baar trip ho raha hai ya ghar mein ab bhi purana fuse box hai? Hum load ke hisaab se sahi rating ka MCB, poore ghar ke liye RCCB aur saaf-suthra labelled DB board lagate hain — taaki kisi bhi fault par sirf wahi circuit band ho.",
    includes: [
      "MCB badalna ya naya lagana",
      "Naya DB / distribution board installation",
      "RCCB / ELCB (shock protection) fitting",
      "Har circuit ki labelling",
      "Baar-baar trip hone ki wajah dhoondhna",
    ],
    faqs: [
      {
        q: "MCB baar baar trip kyun hota hai?",
        a: "Overload, short circuit, earth leakage ya kharab appliance — teen-chaar wajah hoti hain. Electrician testing karke asli wajah pakadta hai.",
      },
    ],
    keywords: [
      "mcb installation varanasi",
      "db board fitting varanasi",
      "mcb trip problem varanasi",
      "rccb installation varanasi",
    ],
  },
  {
    slug: "switch-socket-repair",
    name: "Switch, Socket & Board",
    hindi: "Switch board repair aur fitting",
    icon: "plug",
    image: images.screwdriverPanel,
    priceFrom: 79,
    unit: "per point",
    short:
      "Dhila socket, jala switch, naya modular board — 1 point se lekar poore ghar tak.",
    intro:
      "Chingari dene wala socket, dhila plug ya jala hua switch chhoti cheez lagti hai, par aag ki sabse badi wajah yahi hoti hai. Hum purane boards ko naye modular switch boards se badalte hain aur heavy appliance ke liye 16A/20A socket alag lagate hain.",
    includes: [
      "Switch / socket repair ya replacement",
      "Naya modular switch board",
      "16A power socket (AC, geyser, washing machine)",
      "USB socket aur smart switch",
    ],
    faqs: [
      {
        q: "Ek switch badalne ka kitna lagta hai?",
        a: "Labour ₹79 per point se shuru. Agar ek visit mein kai kaam hain to visiting charge ek hi baar lagta hai.",
      },
    ],
    keywords: [
      "switch board repair varanasi",
      "socket repair near me varanasi",
      "modular switch fitting varanasi",
    ],
  },
  {
    slug: "fan-installation",
    name: "Fan Installation & Repair",
    hindi: "Pankha lagana aur theek karna",
    icon: "fan",
    image: images.livingRoom,
    priceFrom: 149,
    unit: "per fan",
    short:
      "Ceiling, wall, exhaust aur BLDC fan — fitting, regulator, awaaz aur dheema chalne ki repair.",
    intro:
      "Garmi aane se pehle pankhe ki servicing karwa lijiye. Hum ceiling, wall, exhaust aur BLDC fan lagate hain, regulator badalte hain, aur dheema chalne ya awaaz karne wale pankhe ka capacitor/bearing theek karte hain.",
    includes: [
      "Ceiling / wall / exhaust fan fitting",
      "BLDC aur remote wale fan ki installation",
      "Capacitor, regulator badalna",
      "Fan hook aur down-rod check",
    ],
    faqs: [
      {
        q: "Pankha dheema kyun chal raha hai?",
        a: "Zyadatar capacitor kamzor hota hai. ₹149 ke visit mein jaanch ho jaati hai, capacitor ka daam alag.",
      },
    ],
    keywords: [
      "fan installation varanasi",
      "ceiling fan repair varanasi",
      "pankha theek karne wala varanasi",
    ],
  },
  {
    slug: "light-installation",
    name: "Lights & Chandelier",
    hindi: "Light, jhoomar aur decorative lighting",
    icon: "bulb",
    image: images.pendantLights,
    priceFrom: 99,
    unit: "per light",
    short:
      "Profile light, cove light, panel light, jhoomar aur shaadi-tyohaar ki decorative lighting.",
    intro:
      "Ghar ko premium look dene ka sabse aasan tareeka hai sahi lighting. Hum false ceiling ki cove aur profile lights, LED panels, hanging lights aur bhaari jhoomar ko surakshit tarike se lagate hain — saath mein dimmer aur smart control bhi.",
    includes: [
      "LED panel, downlight, spotlight",
      "Profile aur cove light (false ceiling)",
      "Chandelier / jhoomar fitting",
      "Outdoor, gate aur garden lights",
      "Shaadi aur Diwali ki decorative lighting",
    ],
    faqs: [
      {
        q: "Bhaari jhoomar lagwa sakte hain?",
        a: "Haan, hum chhat mein mazboot hook/anchor laga kar jhoomar fit karte hain aur alag switch ya dimmer bhi de sakte hain.",
      },
    ],
    keywords: [
      "light fitting varanasi",
      "chandelier installation varanasi",
      "profile light installation varanasi",
      "jhoomar lagwana varanasi",
    ],
  },
  {
    slug: "inverter-installation",
    name: "Inverter & Battery Wiring",
    hindi: "Inverter ki wiring aur fitting",
    icon: "battery",
    image: images.panelTesting,
    priceFrom: 499,
    unit: "per setup",
    short:
      "Naya inverter lagana, alag inverter line, changeover switch aur battery connection.",
    intro:
      "Bijli jaane par poora ghar nahi, sirf zaroori points inverter par chalne chahiye — taaki battery zyada der chale. Hum alag inverter circuit, changeover switch aur surakshit battery connection ke saath inverter lagate hain.",
    includes: [
      "Inverter aur battery installation",
      "Zaroori points ke liye alag inverter line",
      "Changeover switch",
      "Solar inverter ke liye wiring",
    ],
    faqs: [
      {
        q: "Kya poore ghar ko inverter par chala sakte hain?",
        a: "Load ke hisaab se. Hum light-fan ke liye alag line karte hain taaki AC/geyser jaise heavy load inverter par na aayein.",
      },
    ],
    keywords: [
      "inverter installation varanasi",
      "inverter wiring varanasi",
      "inverter line alag karwana",
    ],
  },
  {
    slug: "ac-geyser-wiring",
    name: "AC & Geyser Point",
    hindi: "AC aur geyser ki heavy wiring",
    icon: "snow",
    image: images.chandelierRoom,
    priceFrom: 349,
    unit: "per point",
    short:
      "AC aur geyser ke liye 4 sq.mm wire, alag MCB aur 20A socket — bina garam hue chalne wala point.",
    intro:
      "AC ya geyser ko aam socket par chalana sabse khatarnak galti hai. Hum DB se seedha 4 sq.mm wire, alag MCB aur 20A socket ke saath dedicated heavy point banate hain.",
    includes: [
      "AC ke liye alag line aur MCB",
      "Geyser point aur 20A socket",
      "Stabilizer connection",
      "Heavy load testing",
    ],
    faqs: [
      {
        q: "AC ke liye kaun sa wire chahiye?",
        a: "1.5 ton tak ke liye kam se kam 2.5 sq.mm, aur lambi doori ya 2 ton ke liye 4 sq.mm copper wire sahi rehta hai.",
      },
    ],
    keywords: [
      "ac point wiring varanasi",
      "geyser installation varanasi",
      "ac wiring electrician varanasi",
    ],
  },
  {
    slug: "earthing",
    name: "Earthing & Safety Audit",
    hindi: "Earthing aur shock se suraksha",
    icon: "shield",
    image: images.breakerBox,
    priceFrom: 1499,
    unit: "per pit",
    short:
      "Pipe/plate/chemical earthing, earth resistance testing aur poore ghar ka safety audit.",
    intro:
      "Fridge ya washing machine chhoone par halka current lagta hai? Ye kamzor earthing ki nishani hai. Hum earth resistance meter se testing karte hain aur zaroorat ho to nayi pipe, plate ya chemical earthing karte hain.",
    includes: [
      "Earth resistance testing",
      "Pipe / plate / chemical earthing",
      "Earth leakage ki jaanch",
      "Poore ghar ki safety audit report",
    ],
    faqs: [
      {
        q: "Earthing kitne saal chalti hai?",
        a: "Sahi tarike se ki gayi earthing saalon chalti hai, par har saal ek baar testing zaroor karwani chahiye — khaas kar barsaat se pehle.",
      },
    ],
    keywords: [
      "earthing work varanasi",
      "chemical earthing varanasi",
      "ghar mein current aa raha hai",
    ],
  },
  {
    slug: "short-circuit-repair",
    name: "Short Circuit & Emergency",
    hindi: "Short circuit aur emergency repair",
    icon: "alert",
    image: images.panelTesting,
    priceFrom: 299,
    unit: "visit",
    short:
      "Aadha ghar band, chingari, jalne ki smell — 24x7 emergency electrician Varanasi mein.",
    intro:
      "Bijli ka fault raat ko bhi aa sakta hai. Aadha ghar band ho, MCB baar-baar gire ya kahin se jalne ki smell aaye — turant call karein. Hamara emergency electrician fault ko dhoondh kar surakshit tarike se theek karta hai.",
    includes: [
      "Short circuit ki jagah dhoondhna",
      "Jale hue wire aur switch badalna",
      "Aadha ghar band hone ka fault",
      "Raat aur chhutti ke din bhi seva",
    ],
    faqs: [
      {
        q: "Raat ko electrician milega?",
        a: "Haan, emergency seva 24x7 hai. Raat 10 baje ke baad thoda extra visiting charge lagta hai jo pehle hi bata diya jaata hai.",
      },
    ],
    keywords: [
      "emergency electrician varanasi",
      "24 hour electrician varanasi",
      "short circuit repair varanasi",
      "electrician near me open now varanasi",
    ],
  },
  {
    slug: "cctv-smart-home",
    name: "CCTV, Doorbell & Smart Home",
    hindi: "CCTV, video doorbell aur smart switch",
    icon: "camera",
    image: images.handsWires,
    priceFrom: 399,
    unit: "per device",
    short:
      "CCTV camera, video doorbell, smart switch aur WiFi automation — mobile se ghar control.",
    intro:
      "Ghar aur dukaan ki suraksha ke liye CCTV camera ki saaf wiring, power backup ke saath, aur mobile par live view set karte hain. Saath mein video doorbell aur smart switch se lights-fan phone se chalaiye.",
    includes: [
      "CCTV camera wiring aur DVR/NVR setup",
      "Mobile app par live view",
      "Video doorbell",
      "Smart switch aur WiFi automation",
    ],
    faqs: [
      {
        q: "CCTV ki wiring diwar ke andar ho sakti hai?",
        a: "Haan, naye ghar mein conduit ke andar, aur purane mein saaf casing ke saath taaki taar latke na dikhein.",
      },
    ],
    keywords: [
      "cctv installation varanasi",
      "smart switch installation varanasi",
      "video doorbell installation varanasi",
    ],
  },
  {
    slug: "three-phase-wiring",
    name: "3-Phase & Meter Board",
    hindi: "3 phase wiring aur meter board",
    icon: "bolt",
    image: images.screwdriverPanel,
    priceFrom: 1999,
    unit: "se shuru",
    short:
      "Single se 3-phase, load badhwane ke baad ki wiring, meter board aur phase balancing.",
    intro:
      "AC aur heavy machines badhne par 3-phase connection lena padta hai. Bijli vibhag se connection milne ke baad hum ghar ke andar 3-phase DB, phase balancing aur meter board ki wiring karte hain, aur application ke liye zaroori load details tayyar karne mein madad karte hain.",
    includes: [
      "3-phase DB aur MCB setup",
      "Teeno phase par load balancing",
      "Meter board aur main switch wiring",
      "Load calculation report",
    ],
    faqs: [
      {
        q: "3-phase connection kaun deta hai?",
        a: "Connection aur meter bijli vibhag (discom) deta hai. Hum ghar ke andar ki saari wiring aur load ki taiyari karte hain.",
      },
    ],
    keywords: [
      "3 phase wiring varanasi",
      "meter board wiring varanasi",
      "load increase wiring varanasi",
    ],
  },
  {
    slug: "commercial-wiring",
    name: "Shop, Office & Commercial",
    hindi: "Dukaan, office aur showroom wiring",
    icon: "building",
    image: images.pendantLights,
    priceFrom: 25,
    unit: "per sq.ft",
    short:
      "Showroom lighting, office networking points, clinic aur coaching ki poori electrical setup.",
    intro:
      "Dukaan ki lighting hi grahak ko andar bulati hai. Hum showroom, office, clinic, cafe aur coaching ki poori wiring, track lights, signage aur UPS line ek tay samay mein karte hain — zaroorat ho to raat mein, taaki aapka business band na ho.",
    includes: [
      "Showroom track aur display lighting",
      "Office mein power + networking points",
      "UPS aur server line",
      "Signboard aur glow sign wiring",
      "Business hours ke baad kaam",
    ],
    faqs: [
      {
        q: "Kya raat mein kaam ho sakta hai?",
        a: "Haan, dukaan aur office ke liye hum business hours ke baad bhi kaam karte hain.",
      },
    ],
    keywords: [
      "commercial electrician varanasi",
      "shop wiring varanasi",
      "office electrical work varanasi",
      "showroom lighting varanasi",
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Pricing page ke liye quick rate card (labour, "se shuru")
export const rateCard = [
  { group: "Switch & Socket", items: [
    ["Switch / socket badalna", 79, "per point"],
    ["Naya modular switch board", 249, "per board"],
    ["16A / 20A power socket", 199, "per point"],
  ]},
  { group: "Fan & Light", items: [
    ["Ceiling fan fitting", 149, "per fan"],
    ["Fan repair (capacitor/regulator)", 149, "per fan"],
    ["LED / panel light fitting", 99, "per light"],
    ["Chandelier / jhoomar fitting", 699, "se shuru"],
  ]},
  { group: "MCB & Safety", items: [
    ["MCB badalna", 149, "per MCB"],
    ["Naya DB board", 899, "se shuru"],
    ["RCCB installation", 499, "per unit"],
    ["Earthing (pipe/plate)", 1499, "per pit"],
  ]},
  { group: "Heavy Points", items: [
    ["AC point (alag line + MCB)", 349, "per point"],
    ["Geyser point", 349, "per point"],
    ["Inverter installation", 499, "per setup"],
  ]},
  { group: "Wiring", items: [
    ["Nayi concealed wiring", 22, "per sq.ft"],
    ["Purane ghar ki rewiring", 18, "per sq.ft"],
    ["Casing-capping wiring", 45, "per metre"],
    ["Dukaan / office wiring", 25, "per sq.ft"],
  ]},
];

export const visitCharge = 99; // kaam karwane par adjust ho jaata hai
