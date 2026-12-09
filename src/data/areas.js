// Varanasi ke mohalle — har area ka apna SEO page banta hai: /electrician-in/<slug>
// type: "old-city" (purane makaan, tang galiyan) | "colony" | "mixed" | "outskirts"
export const areas = [
  // ── Hamari dukaan (Laxmi Hardware, Benipur Chauraha) ke paas — Sarnath zone, PIN 221007 ──
  { slug: "benipur", name: "Benipur", hindi: "बेनीपुर", type: "near", near: true, landmark: "Benipur Chauraha, NDRF building ke paas", nearby: ["om-nagar-colony", "kashi-enclave", "paharia", "sarnath"] },
  { slug: "om-nagar-colony", name: "Om Nagar Colony", hindi: "ओम नगर कॉलोनी", type: "near", near: true, landmark: "Benipur Chauraha", nearby: ["benipur", "kashi-enclave", "paharia", "ashapur"] },
  { slug: "kashi-enclave", name: "Kashi Enclave", hindi: "काशी एन्क्लेव", type: "near", near: true, landmark: "Benipur", nearby: ["benipur", "om-nagar-colony", "paharia"] },
  { slug: "paharia", name: "Pahariya", hindi: "पहड़िया", type: "near", near: true, landmark: "Pahariya Mandi", nearby: ["benipur", "akatha", "ashapur", "khajuri", "sarnath"] },
  { slug: "sarnath", name: "Sarnath", hindi: "सारनाथ", type: "near", near: true, landmark: "Dhamek Stupa", nearby: ["ashapur", "benipur", "mawaiya", "chandra-chauraha"] },
  { slug: "ashapur", name: "Ashapur", hindi: "आशापुर", type: "near", near: true, nearby: ["sarnath", "paharia", "benipur", "chandra-chauraha"] },
  { slug: "mawaiya", name: "Mawaiya", hindi: "मवइया", type: "near", near: true, nearby: ["sarnath", "paharia", "benipur"] },
  { slug: "akatha", name: "Akatha", hindi: "अकथा", type: "near", near: true, nearby: ["paharia", "pandeypur", "khajuri", "lalpur"] },
  { slug: "khajuri", name: "Khajuri Colony", hindi: "खजुरी", type: "near", near: true, nearby: ["akatha", "pandeypur", "paharia"] },
  { slug: "lalpur", name: "Lalpur", hindi: "लालपुर", type: "near", near: true, nearby: ["akatha", "pandeypur", "khajuri"] },
  { slug: "chandra-chauraha", name: "Chandra Chauraha", hindi: "चंद्रा चौराहा", type: "near", near: true, nearby: ["ledhupur", "ashapur", "sarnath"] },
  { slug: "ledhupur", name: "Ledhupur", hindi: "लेढूपुर", type: "near", near: true, nearby: ["chandra-chauraha", "sarnath", "rasoolgarh"] },
  { slug: "rasoolgarh", name: "Rasoolgarh", hindi: "रसूलगढ़", type: "near", near: true, nearby: ["ledhupur", "sarnath", "sultanpur"] },
  { slug: "sultanpur", name: "Sultanpur", hindi: "सुल्तानपुर", type: "near", near: true, nearby: ["rasoolgarh", "sarnath", "ledhupur"] },
  { slug: "lamahi", name: "Lamahi", hindi: "लमही", type: "near", near: true, landmark: "Munshi Premchand ki janmasthali", nearby: ["pandeypur", "akatha", "paharia"] },
  { slug: "lanka", name: "Lanka", hindi: "लंका", type: "mixed", landmark: "BHU ke main gate", nearby: ["assi", "durgakund", "sunderpur", "naria"] },
  { slug: "assi", name: "Assi", hindi: "अस्सी", type: "old-city", landmark: "Assi Ghat", nearby: ["lanka", "bhelupur", "shivala", "durgakund"] },
  { slug: "bhelupur", name: "Bhelupur", hindi: "भेलूपुर", type: "old-city", nearby: ["assi", "kamachha", "shivala", "sonarpura"] },
  { slug: "durgakund", name: "Durgakund", hindi: "दुर्गाकुंड", type: "mixed", landmark: "Durga Mandir", nearby: ["lanka", "assi", "bhelupur", "kamachha"] },
  { slug: "sigra", name: "Sigra", hindi: "सिगरा", type: "colony", nearby: ["mahmoorganj", "rathyatra", "maldahiya", "lahurabir"] },
  { slug: "mahmoorganj", name: "Mahmoorganj", hindi: "महमूरगंज", type: "colony", nearby: ["sigra", "rathyatra", "manduadih", "kamachha"] },
  { slug: "rathyatra", name: "Rathyatra", hindi: "रथयात्रा", type: "mixed", nearby: ["sigra", "mahmoorganj", "kamachha", "bhelupur"] },
  { slug: "kamachha", name: "Kamachha", hindi: "कमच्छा", type: "old-city", nearby: ["bhelupur", "rathyatra", "durgakund", "sigra"] },
  { slug: "godowlia", name: "Godowlia", hindi: "गोदौलिया", type: "old-city", landmark: "Dashashwamedh Ghat", nearby: ["dashashwamedh", "bengali-tola", "chowk", "luxa"] },
  { slug: "dashashwamedh", name: "Dashashwamedh", hindi: "दशाश्वमेध", type: "old-city", landmark: "Dashashwamedh Ghat", nearby: ["godowlia", "bengali-tola", "chowk"] },
  { slug: "bengali-tola", name: "Bengali Tola", hindi: "बंगाली टोला", type: "old-city", nearby: ["godowlia", "dashashwamedh", "sonarpura"] },
  { slug: "sonarpura", name: "Sonarpura", hindi: "सोनारपुरा", type: "old-city", nearby: ["bengali-tola", "bhelupur", "shivala"] },
  { slug: "shivala", name: "Shivala", hindi: "शिवाला", type: "old-city", nearby: ["assi", "sonarpura", "bhelupur"] },
  { slug: "chowk", name: "Chowk", hindi: "चौक", type: "old-city", nearby: ["godowlia", "maidagin", "dashashwamedh"] },
  { slug: "maidagin", name: "Maidagin", hindi: "मैदागिन", type: "old-city", nearby: ["chowk", "kabir-chaura", "lahurabir"] },
  { slug: "kabir-chaura", name: "Kabir Chaura", hindi: "कबीरचौरा", type: "old-city", nearby: ["maidagin", "lahurabir", "chetganj"] },
  { slug: "lahurabir", name: "Lahurabir", hindi: "लहुराबीर", type: "mixed", nearby: ["maldahiya", "kabir-chaura", "sigra", "chetganj"] },
  { slug: "chetganj", name: "Chetganj", hindi: "चेतगंज", type: "old-city", nearby: ["lahurabir", "kabir-chaura", "luxa"] },
  { slug: "luxa", name: "Luxa", hindi: "लक्सा", type: "old-city", nearby: ["godowlia", "chetganj", "sigra"] },
  { slug: "maldahiya", name: "Maldahiya", hindi: "मलदहिया", type: "mixed", nearby: ["lahurabir", "sigra", "cantonment", "nadesar"] },
  { slug: "nadesar", name: "Nadesar", hindi: "नदेसर", type: "colony", nearby: ["cantonment", "maldahiya", "ardali-bazar"] },
  { slug: "cantonment", name: "Cantonment", hindi: "कैंटोनमेंट", type: "colony", landmark: "Varanasi Junction (Cantt) station", nearby: ["nadesar", "ardali-bazar", "maldahiya"] },
  { slug: "ardali-bazar", name: "Ardali Bazar", hindi: "अर्दली बाज़ार", type: "colony", nearby: ["cantonment", "nadesar", "shivpur", "pandeypur"] },
  { slug: "shivpur", name: "Shivpur", hindi: "शिवपुर", type: "colony", nearby: ["ardali-bazar", "pandeypur", "tarna"] },
  { slug: "pandeypur", name: "Pandeypur", hindi: "पांडेयपुर", type: "colony", nearby: ["paharia", "ashapur", "shivpur", "ardali-bazar"] },
  { slug: "sunderpur", name: "Sunderpur", hindi: "सुंदरपुर", type: "colony", nearby: ["lanka", "naria", "blw", "chitaipur"] },
  { slug: "naria", name: "Naria", hindi: "नरिया", type: "colony", nearby: ["lanka", "sunderpur", "saket-nagar"] },
  { slug: "saket-nagar", name: "Saket Nagar", hindi: "साकेत नगर", type: "colony", nearby: ["naria", "lanka", "sunderpur"] },
  { slug: "blw", name: "BLW (DLW)", hindi: "बीएलडब्ल्यू", type: "colony", landmark: "Banaras Locomotive Works", nearby: ["manduadih", "sunderpur", "chitaipur"] },
  { slug: "manduadih", name: "Manduadih", hindi: "मंडुआडीह", type: "mixed", landmark: "Banaras railway station", nearby: ["blw", "mahmoorganj", "lahartara"] },
  { slug: "lahartara", name: "Lahartara", hindi: "लहरतारा", type: "mixed", nearby: ["manduadih", "blw", "cantonment"] },
  { slug: "chitaipur", name: "Chitaipur", hindi: "चितईपुर", type: "colony", nearby: ["sunderpur", "blw", "lanka"] },
  { slug: "ramnagar", name: "Ramnagar", hindi: "रामनगर", type: "outskirts", landmark: "Ramnagar Fort", nearby: ["lanka", "sunderpur"] },
  { slug: "tarna", name: "Tarna", hindi: "तरना", type: "outskirts", nearby: ["shivpur", "babatpur"] },
  { slug: "babatpur", name: "Babatpur", hindi: "बाबतपुर", type: "outskirts", landmark: "Varanasi Airport", nearby: ["tarna", "shivpur"] },
];

export const nearAreas = areas.filter((a) => a.near);

export const getArea = (slug) => areas.find((a) => a.slug === slug);

export const areaTypeCopy = {
  near: {
    title: "Hamari dukaan bilkul paas — saaman aur electrician dono turant",
    text: "Laxmi Hardware, Benipur Chauraha (NDRF building ke paas) se hamari team roz Sarnath–Pahariya ilaake mein kaam karti hai. Wire, MCB, switch ya pipe kam pad jaaye to kaam rukta nahi — saaman seedha apni dukaan se aata hai, sahi daam aur pakke bill ke saath.",
  },
  "old-city": {
    title: "Purane Kashi ke makaanon ka khaas dhyan",
    text: "Pakke Mahal aur ghaton ke aas-paas ke makaan 50–100 saal purane hain — moti deewarein, tang galiyan aur kai baar aluminium ki purani wiring. Hamari team chhote auzaar aur kam tod-phod wale tareeke se kaam karti hai, aur saaman galiyon tak khud pahunchati hai.",
  },
  colony: {
    title: "Naye makaan aur colonies ke liye poori wiring",
    text: "Colony aur naye ghar banne wale ilaakon mein hum construction ke saath-saath concealed wiring, DB, earthing aur heavy AC points ka poora kaam ek package mein karte hain — layout se lekar final testing tak.",
  },
  mixed: {
    title: "Ghar, dukaan aur PG — sab ke liye",
    text: "Is ilaake mein ghar, dukaanein, hostel aur PG sab hain. Hum ghar ki repair ke saath-saath dukaan ki lighting, PG ke liye alag sub-meter aur coaching/office ki wiring bhi karte hain.",
  },
  outskirts: {
    title: "Shahar ke bahar bhi wahi rate",
    text: "Varanasi ke bahari ilaakon mein bhi hum naye makaan, farmhouse aur godown ki wiring karte hain. Bade kaam par koi extra travel charge nahi.",
  },
};
