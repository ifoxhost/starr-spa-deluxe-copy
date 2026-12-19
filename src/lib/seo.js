export const SITE_URL = "https://starr-spa.base44.app";
export const BRAND = "Starr Spa";
export const PHONE = "+27736181115";
export const EMAIL = "info@starr-spa.co.za";
export const PRIMARY_IMAGE = "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/561cee8d6fda34681f08f30a4e3cbd53_WhatsAppImage2026-12-13at1629321.jpeg";

export const KEYWORDS = {
  home: "Starr Spa, massage in Sandton, sensual massage Johannesburg, nuru massage Sandton, tantric massage Sandton, body to body massage, luxury massage studio Sandton, private spa Johannesburg, discreet massage Sandton, four hands massage",
  services: "massage prices Sandton, nuru massage price Sandton, sensual massage menu, deep tissue massage Sandton, reflexology Sandton, lingam massage, four hands massage Sandton, grooming and waxing Sandton, massage services Johannesburg",
  therapists: "Starr Spa therapists, massage therapist Sandton, sensual therapist Johannesburg, nuru therapist Sandton, GFE companion Sandton, book a massage therapist Sandton",
  escorts: "escort services Sandton, companion Johannesburg, GFE companion Sandton, discreet escort Sandton, dinner companion Sandton, corporate escort Johannesburg, escort booking Sandton",
  contact: "book massage Sandton, Starr Spa contact details, WhatsApp massage booking Sandton, massage near Sandton City, spa booking Johannesburg"
};

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BRAND,
  description: "Private luxury massage and sensual spa studio in Sandton City, Johannesburg, offering Swedish, deep tissue, sensual, Nuru, tantric and four-hands massage, plus discreet companion services.",
  url: SITE_URL,
  image: PRIMARY_IMAGE,
  logo: PRIMARY_IMAGE,
  telephone: PHONE,
  email: EMAIL,
  priceRange: "R400 - R3600",
  currenciesAccepted: "ZAR",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sandton",
    addressRegion: "Gauteng",
    addressCountry: "ZA"
  },
  areaServed: [
    { "@type": "City", name: "Sandton" },
    { "@type": "City", name: "Johannesburg" }
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "18:00" }
  ],
  sameAs: ["https://instagram.com/starrspa", "https://facebook.com/starrspa"]
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`
  }))
});

export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a }
  }))
});