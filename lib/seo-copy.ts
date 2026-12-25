// Search titles and descriptions for the fixed pages of the site.
//
// The CMS always has the last word: `was` is the title the CMS held when this copy was written. As soon as an
// editor changes that title in the CMS, the CMS title and description are used instead of the ones below.
// Titles stay at 60 characters or fewer and descriptions between 110 and 160, so Google shows them whole.
export type SeoCopy = { title: string; description: string; was?: string };

export const SEO_COPY: Record<string, SeoCopy> = {
  "/": {
    title: "PPF, Ceramic Coating & Car Detailing in Dubai | AutoGlow",
    description: "Paint protection film, ceramic coating, window tinting and detailing at AutoGlow studios in Al Quoz, Dubai and Musaffah, Abu Dhabi. Book a consultation.",
  },
  "/ar": {
    title: "حماية وتلميع السيارات في دبي وأبوظبي | AutoGlow",
    description: "أفلام حماية الطلاء PPF والطلاء السيراميكي وتظليل النوافذ وتلميع السيارات في استوديوهات AutoGlow في القوز بدبي ومصفح بأبوظبي. احجز استشارتك الآن.",
  },
  "/ar/privacy": {
    title: "سياسة الخصوصية | AutoGlow الإمارات",
    description: "كيف تجمع AutoGlow الإمارات معلوماتك الشخصية وتستخدمها وتحميها عند زيارة موقع autoglow.ae أو حجز خدمة في استوديو دبي أو استوديو أبوظبي.",
  },
  "/ar/terms": {
    title: "شروط الخدمة | AutoGlow الإمارات",
    description: "شروط استخدام موقع autoglow.ae وحجز خدمات حماية الطلاء والتلميع والإصلاح في استوديوهات AutoGlow في دبي وأبوظبي، بما في ذلك الضمان والمواعيد.",
  },
  "/glanzpro": {
    was: "GlanzPro | Advanced Surface Protection & High-Gloss Coatings",
    title: "GlanzPro Ceramic & Graphene Coating UAE | AutoGlow",
    description: "GlanzPro is AutoGlow's own ceramic and graphene nanocoating line for cars, homes, commercial buildings and boats. Applied in Dubai and Abu Dhabi.",
  },
  "/about": {
    was: "About AutoGlow | Precision Surface Protection Specialists in the UAE",
    title: "About AutoGlow | Car Protection Studios in the UAE",
    description: "AutoGlow protects, restores and details cars at two UAE studios in Dubai and Abu Dhabi. Read our story, our standards and the brands we work with.",
  },
  "/contact": {
    was: "Contact AutoGlow | Book a Consultation in Dubai or Abu Dhabi",
    title: "Contact AutoGlow | Book in Dubai or Abu Dhabi",
    description: "Call, WhatsApp or send a request to book PPF, coating, tinting or detailing at AutoGlow in Al Quoz, Dubai or Musaffah, Abu Dhabi. Open Monday to Saturday.",
  },
  "/gallery": {
    title: "PPF & Car Detailing Gallery, Dubai | AutoGlow",
    description: "Photos and videos of cars finished at AutoGlow in Dubai and Abu Dhabi: XPEL PPF, ceramic coating, paint restoration and detailing on supercars and SUVs.",
  },
  "/reviews": {
    title: "AutoGlow Reviews | Dubai & Abu Dhabi Studios",
    description: "Read Google reviews for the AutoGlow studios in Al Quoz, Dubai and Musaffah, Abu Dhabi, then see each studio's address, services and directions.",
  },
  "/locations": {
    title: "AutoGlow Studios in Dubai & Abu Dhabi",
    description: "Find AutoGlow's car protection and detailing studios in Al Quoz, Dubai and Musaffah M4, Abu Dhabi. See addresses, phone numbers, hours and directions.",
  },
  "/locations/dubai": {
    was: "Car Detailing & Paint Protection in Al Quoz, Dubai | AutoGlow",
    title: "Car Detailing & PPF in Al Quoz, Dubai | AutoGlow",
    description: "Visit AutoGlow Dubai in Al Quoz Industrial 2 for PPF, ceramic coating, tinting, detailing and repairs. Get the address, hours, phone number and directions.",
  },
  "/locations/abu-dhabi": {
    was: "Car Detailing & Paint Protection in Musaffah, Abu Dhabi | AutoGlow",
    title: "Car Detailing & PPF in Musaffah, Abu Dhabi | AutoGlow",
    description: "Visit AutoGlow Abu Dhabi in Musaffah M4 for PPF, ceramic coating, tinting, detailing and repairs. Get the address, hours, phone number and directions.",
  },
  "/services": {
    was: "Our Services | AutoGlow Paint Protection & Detailing",
    title: "Car Care Services in Dubai & Abu Dhabi | AutoGlow",
    description: "All 14 AutoGlow services in one place: PPF, ceramic coating, window tinting, wrapping, polishing, detailing, body repair and more in Dubai and Abu Dhabi.",
  },
  "/services/paint-protection-film": {
    was: "Paint Protection Film in Dubai & Abu Dhabi | AutoGlow",
    title: "PPF Dubai & Abu Dhabi | Paint Protection Film | AutoGlow",
    description: "XPEL paint protection film (PPF) in Dubai and Abu Dhabi. Self-healing film against stone chips and sand, cut to your car. Front or full body. Book a visit.",
  },
  "/services/ceramic-coating": {
    was: "Ceramic & Graphene Coating Dubai | Permagard — AutoGlow",
    title: "Ceramic Coating Dubai & Abu Dhabi | AutoGlow",
    description: "Protect your paint from Dubai's sun and sand with Permagard ceramic and graphene coating. Water-repellent, 9H-hard, long-lasting gloss. Book a consultation.",
  },
  "/services/paint-correction": {
    was: "Paint Correction & Polishing Dubai | AutoGlow",
    title: "Car Polishing & Paint Correction Dubai | AutoGlow",
    description: "Remove swirl marks, scratches and oxidation with multi-stage car polishing in Dubai and Abu Dhabi. Measured, clear-coat-safe process. Get a quote.",
  },
  "/services/vinyl-wrapping": {
    was: "Vinyl Wrapping Dubai | Car Wrap & Customization — AutoGlow",
    title: "Car Wrapping Dubai & Abu Dhabi | Vinyl Wrap | AutoGlow",
    description: "Full color change, chrome delete and custom vinyl car wraps in Dubai and Abu Dhabi. Cast vinyl, paint-safe and fully reversible. Book a consultation.",
  },
  "/services/window-tinting": {
    was: "Window Tinting Dubai | Ceramic & IR Film — AutoGlow",
    title: "Car Window Tinting Dubai & Abu Dhabi | AutoGlow",
    description: "Cut cabin heat and UV with ceramic car window tinting in Dubai and Abu Dhabi. RTA-compliant VLT options and precise installation. Book a consultation.",
  },
  "/services/full-detailing": {
    was: "Full Car Detailing Dubai | Interior & Exterior — AutoGlow",
    title: "Car Detailing Dubai & Abu Dhabi | AutoGlow",
    description: "Full car detailing in Dubai and Abu Dhabi: deep interior cleaning, exterior decontamination, steam cleaning, leather care and odor removal. Book a visit.",
  },
  "/services/interior-restoration": {
    was: "Leather & Interior Restoration Dubai | AutoGlow",
    title: "Car Interior & Leather Repair Dubai | AutoGlow",
    description: "Repair cracked, torn or sun-faded car leather in Dubai and Abu Dhabi. Color-matched recoloring, seat repair and steering wheel restoration. Get a quote.",
  },
  "/services/peelable-paint": {
    was: "Peelable Paint Dubai | Reversible Color Change — AutoGlow",
    title: "Peelable Paint Dubai & Abu Dhabi | AutoGlow",
    description: "Change your car's color with fully removable peelable paint in Dubai and Abu Dhabi. Matte, satin, gloss and custom finishes. Get a quote.",
  },
  "/services/wheel-repair": {
    was: "Wheel & Rim Repair Dubai | Curb Rash, Diamond Cut — AutoGlow",
    title: "Rim Repair Dubai & Abu Dhabi | Alloy Wheels | AutoGlow",
    description: "Rim repair in Dubai and Abu Dhabi: curb rash removal, diamond cut refinishing and rim straightening for alloy wheels. Restore yours. Get a quote today.",
  },
  "/services/glass-repair": {
    was: "Windshield & Glass Repair Dubai | AutoGlow",
    title: "Windscreen Repair Dubai & Abu Dhabi | AutoGlow",
    description: "Fast windscreen chip and crack repair, plus OEM-quality windshield replacement in Dubai and Abu Dhabi. Fix a small chip before it needs a new screen.",
  },
  "/services/body-shop": {
    was: "Body Shop & Collision Repair Dubai | AutoGlow",
    title: "Car Body Shop Dubai | Dent & Paint Repair | AutoGlow",
    description: "Factory-matched paint, panel repair and collision restoration in Dubai and Abu Dhabi. We handle the insurance process. Book an assessment today.",
  },
  "/services/auto-maintenance": {
    was: "Car Maintenance & Oil Change Dubai | AutoGlow",
    title: "Car Service & Oil Change Dubai | AutoGlow",
    description: "Oil changes, filter replacement and multi-point inspection in Dubai and Abu Dhabi, from the studio that already knows your car. Book a service.",
  },
  "/services/wash": {
    was: "Car Wash Dubai | Express, Premium & VIP — AutoGlow",
    title: "Car Wash in Al Quoz, Dubai & Abu Dhabi | AutoGlow",
    description: "Express, premium and touchless car wash options in Al Quoz, Dubai and Musaffah, Abu Dhabi. Regular washing that keeps sand and dust off your finish.",
  },
  "/services/commercial-residential": {
    was: "Commercial & Residential Window Film Dubai | AutoGlow",
    title: "Home & Office Window Film Dubai | AutoGlow",
    description: "Window film and surface protection for homes, offices and hotels in Dubai and Abu Dhabi. Heat rejection, privacy and glass protection. Request a quote.",
  },
  "/blog": {
    title: "PPF & Car Care Guides for the UAE | AutoGlow Blog",
    description: "Practical guides on paint protection film, ceramic coating, window tint law and car care in Dubai and Abu Dhabi, written by the AutoGlow team.",
  },
  "/privacy": {
    title: "Privacy Policy | AutoGlow Dubai & Abu Dhabi",
    description: "How AutoGlow UAE collects, uses and protects your personal information when you visit autoglow.ae or book a service at our Dubai or Abu Dhabi studio.",
  },
  "/terms": {
    title: "Terms of Service | AutoGlow Dubai & Abu Dhabi",
    description: "The terms for using autoglow.ae and for booking paint protection, detailing and repair services at the AutoGlow studios in Dubai and Abu Dhabi.",
  },
  "/blog/the-ultimate-guide-to-ppf-in-dubai": {
    title: "Paint Protection Film (PPF) Guide for the UAE | AutoGlow",
    description: "How XPEL paint protection film guards luxury cars against UAE heat, UV and sandstorms, the main benefits, and what to look for when choosing an installer.",
  },
  "/blog/how-to-choose-ppf-installer-dubai": {
    was: "How to Choose a PPF Installer in Dubai: 9 Questions to Ask | AutoGlow",
    title: "How to Choose a PPF Installer in Dubai: 9 Questions to Ask",
    description: "Nine questions that separate a serious PPF installer in Dubai from the rest: warranty registration, cut patterns, edge work, bay conditions and red flags.",
  },
  "/blog/uae-window-tint-law-2026-what-is-actually-legal": {
    title: "UAE Window Tint Law 2026: What Is Actually Legal | AutoGlow",
    description: "The legal tint limit in the UAE is 50 percent on side and rear glass, black film only. See the exact rule, the AED 1,500 fine and the windshield rule.",
  },
};
