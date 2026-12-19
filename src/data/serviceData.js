const BASE = "https://raw.githubusercontent.com/ifoxhost/gentlemen-spa-deluxe/main/public/lovable-uploads";

export const serviceCategories = [
  { id: "massage", name: "Massage Services", slug: "massage-services", description: "Our core massage services" },
  { id: "nuru", name: "Nuru Massage", slug: "nuru-massage", description: "Signature Nuru massage" },
  { id: "double", name: "Double Massage (4 Hands)", slug: "double-massage", description: "Four hands luxury" },
  { id: "escort", name: "Gentlemen Escort Services", slug: "escort-services", description: "Professional escort services" },
  { id: "grooming", name: "Grooming & Waxing Services", slug: "grooming-services", description: "Professional grooming" }
];

export const services = [
  {
    id: 1, title: "Swedish Massage",
    description: "A gentle, relaxing massage that improves circulation and relieves muscle tension. Perfect for first-time clients and those seeking sensual stress relief.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/6328f0ad-c370-4ae8-8f6f-bb3b6fde8afd.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 2, title: "Deep Tissue Massage",
    description: "Targets the deeper layers of muscle and connective tissue to release chronic tension and pain. Ideal for those with specific problem areas.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/a14e67d6-67b5-45cf-b014-893730bc5be1.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 3, title: "Sensual Massage",
    description: "A sensual and deeply relaxing full-body massage designed to awaken the senses and release tension throughout the body for complete relaxation.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/00392451-ad16-4d82-b3a7-8a1d6db27068.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 4, title: "Reflexology",
    description: "A therapeutic massage focusing on pressure points in the feet that correspond to different body organs and systems, promoting overall wellness.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/24417c00-afe5-4564-ac5b-695479196f91.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 6, title: "Lingam & Tantric Massage",
    description: "A specialized therapeutic experience combining ancient tantric techniques with modern sensual approaches, focusing on releasing tension and promoting deep relaxation.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/07386cc3-db62-43c3-88e6-543ff26f78df.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 5, title: "Nuru (Body on Body) Massage",
    description: "Our signature Nuru massage is a unique Japanese technique using special gel for the ultimate sensual, full-body relaxation experience.",
    price: "R1000", duration: "60 min",
    image: `${BASE}/fe524984-2e07-4963-a723-a38dea692d74.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "nuru"
  },
  {
    id: 15, title: "Premium Nuru Experience",
    description: "An enhanced Nuru massage experience featuring premium gel, heated massage tables, and extended attention to detail for the most luxurious body-to-body relaxation.",
    price: "R1400", duration: "90 min",
    image: `${BASE}/0729f81f-7db4-4052-84e6-3d255d95cdf1.png`,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "nuru"
  },
  {
    id: 7, title: "Double Massage (4 Hands)",
    description: "Experience the ultimate luxury with two therapists working in synchrony to provide a four-hands massage that doubles the relaxation and pleasure.",
    price: "R2000", duration: "60 min",
    image: `${BASE}/bd8b92f2-3250-44ef-b071-ee7e1f227f50.png`,
    priceOptions: [{ duration: "30 min", price: "R1200" }, { duration: "60 min", price: "R2000" }, { duration: "90 min", price: "R2800" }, { duration: "120 min", price: "R3600" }],
    category: "double"
  },
  {
    id: 9, title: "Hollywood Wax / Body Shave",
    description: "Professional grooming services including Hollywood wax and body shave for a smooth, clean feeling.",
    price: "R600", duration: "45 min",
    image: `${BASE}/c2eab8ad-d4ea-4301-b082-1f622e5e3dc4.png`,
    category: "grooming"
  },
  {
    id: 10, title: "Manicure & Hand Massage",
    description: "Pamper your hands with our luxurious manicure service that includes a relaxing hand massage to improve circulation and relieve tension.",
    price: "R400", duration: "45 min",
    image: `${BASE}/cab00f34-39ca-4abf-b8c4-c629e0f8abc3.png`,
    category: "grooming"
  },
  {
    id: 11, title: "Pedicure & Foot Massage",
    description: "Treat your feet to our premium pedicure service that includes a therapeutic foot massage to relieve stress and promote relaxation.",
    price: "R600", duration: "60 min",
    image: `${BASE}/24417c00-afe5-4564-ac5b-695479196f91.png`,
    category: "grooming"
  },
  {
    id: 12, title: "Individual Escort Service",
    description: "Professional companion for social events, dinners, and personal occasions. Our well-groomed escorts provide sophisticated companionship with discretion and class.",
    price: "R3500", duration: "Half Day (4h)",
    image: `${BASE}/8b39c7fd-4b00-4cde-926b-f33af1cf82bd.png`,
    secondaryImage: `${BASE}/11f6bdc4-583f-4a15-a240-b72c444fd0ed.png`,
    priceOptions: [{ duration: "Half Day (up to 4 hours)", price: "R3500" }, { duration: "Full Day (up to 8 hours)", price: "R6000" }, { duration: "Night Outing (from 7pm)", price: "R4000" }],
    category: "escort"
  },
  {
    id: 13, title: "Corporate Escort Service",
    description: "Professional companionship for business meetings, corporate functions, and networking events with professionalism and business etiquette.",
    price: "R3500", duration: "Half Day (4h)",
    image: `${BASE}/30308083-e70f-4df5-adcb-afaa895ac002.png`,
    secondaryImage: `${BASE}/4c7ca2a3-30ff-48d9-a6bc-41a62d71d1d8.png`,
    priceOptions: [{ duration: "Half Day (up to 4 hours)", price: "R3500" }, { duration: "Full Day (up to 8 hours)", price: "R6000" }, { duration: "Night Outing (from 7pm)", price: "R4000" }],
    category: "escort"
  }
];