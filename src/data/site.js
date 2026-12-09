// ============================================================
//  APNI BUSINESS DETAILS YAHAN BADLO — poori website yahin se chalti hai
// ============================================================

export const site = {
  name: "Laxmi Electric Care",
  shortName: "Laxmi Electric",
  parent: "Laxmi Hardware",
  tagline: "Varanasi ka Premium Electrician Service",
  // Apna domain daalo (bina last slash ke)
  url: "https://www.laxmielectricvaranasi.in",

  // ⚠️ Apna asli number daalo
  phoneDisplay: "+91 83196 50439",
  phone: "+918319650439", // tel: link ke liye
  whatsapp: "918319650439", // country code ke saath, bina + ke
  email: "booking@laxmielectricvaranasi.in",

  // Office / base location (Google Business Profile jaisa hi likho — NAP same hona chahiye)
  address: {
    street: "Laxmi Hardware, Araji No. 114, Benipur Chauraha, Om Nagar Colony, Near NDRF Building, Sarnath, Pahariya",
    locality: "Varanasi",
    region: "Uttar Pradesh",
    postalCode: "221007",
    country: "IN",
  },
  // ⚠️ Google Maps par dukaan ki pin se exact lat/lng daal do
  geo: { lat: 25.3669, lng: 83.0115 },
  serviceRadiusKm: 15,
  landmark: "Benipur Chauraha, NDRF building ke paas",

  hours: "Mo-Su 07:00-22:00",
  shopHoursDisplay: "Dukaan: roz subah 8 se raat 9 baje tak",
  hoursDisplay: "Roz subah 7 se raat 10 baje tak · Emergency 24x7",
  foundingYear: "2024",

  // Google Business Profile ka review link (banne ke baad daalo)
  googleReviewUrl: "",
  googleMapsUrl: "",

  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },

  // Asli customer reviews yahan daalo (Google par aaye reviews hi). Khali chhodoge to section CTA dikhayega.
  // Example: { name: "Customer ka naam", area: "Lanka", text: "Review ka text", service: "House Wiring" }
  reviews: [],
};

export const promises = [
  {
    title: "Fixed Rate, No Surprise",
    hindi: "Jo rate likha, wahi lagega",
    text: "Kaam shuru karne se pehle likhit quote. Baad mein koi chhupa charge nahi.",
    icon: "receipt",
  },
  {
    title: "30 Din Service Guarantee",
    hindi: "Kaam dobara kharab? Free mein theek",
    text: "Hamare kiye kaam mein 30 din ke andar dikkat aaye to bina charge dobara aayenge.",
    icon: "shield",
  },
  {
    title: "Time Par Pahunchna",
    hindi: "Slot aapka, waqt hamara",
    text: "Aap jo time slot chunein, usi mein electrician pahunchega. Der hui to visiting charge maaf.",
    icon: "clock",
  },
  {
    title: "Trained & Verified Team",
    hindi: "ID card ke saath, uniform mein",
    text: "Har electrician ka ID verification. Ghar mein tameez se kaam, kaam ke baad safai.",
    icon: "user",
  },
  {
    title: "Apni Hardware Dukaan",
    hindi: "Laxmi Hardware, Benipur Chauraha",
    text: "ISI mark wire, MCB, switch, pipe — sab hamari apni dukaan se, sahi daam aur pakke bill ke saath. Kaam ruke nahi, saaman turant.",
    icon: "badge",
  },
  {
    title: "Ek Call, Har Kaam",
    hindi: "Switch se lekar poore ghar tak",
    text: "Chhoti repair ho ya naye ghar ki concealed wiring — sab ek hi team se.",
    icon: "bolt",
  },
];

export const amcPlans = [
  {
    name: "Ghar Suraksha",
    price: 999,
    period: "saal",
    for: "1–2 BHK flat ya chhota ghar",
    features: [
      "Saal mein 2 full safety check-up",
      "MCB, DB aur earthing testing",
      "Switch/socket ki chhoti repair free (labour)",
      "Booking mein priority",
    ],
    highlight: false,
  },
  {
    name: "Ghar Suraksha Plus",
    price: 1999,
    period: "saal",
    for: "3–4 BHK ya independent makaan",
    features: [
      "Saal mein 4 full safety check-up",
      "Fan servicing (har visit mein 2 fan)",
      "Saari chhoti repair free (labour)",
      "Emergency visit charge maaf",
      "Material par 10% chhoot",
    ],
    highlight: true,
  },
  {
    name: "Dukaan / Office",
    price: 3499,
    period: "saal",
    for: "Shop, clinic, coaching, office",
    features: [
      "Har mahine 1 visit",
      "Load aur panel inspection report",
      "Business hours ke baad kaam ki suvidha",
      "Saari chhoti repair free (labour)",
      "Dedicated electrician",
    ],
    highlight: false,
  },
];

export const timeSlots = [
  "Subah 8–10",
  "Subah 10–12",
  "Dopahar 12–2",
  "Dopahar 2–4",
  "Shaam 4–6",
  "Shaam 6–8",
  "Emergency (abhi turant)",
];
