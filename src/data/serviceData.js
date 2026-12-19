const IMG = {
  swedish: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/90997987e0bbdcd0d6bc308aa2bcb906_erotic-massage-budapest-for-couples-how-it-can-bring-you-closer.webp",
  deepTissue: "https://media.base44.com/images/public/6b2699cfb39dc370566309aa/f3a945c69f6777fe0b3dc790032dad4b_generated_image.png",
  sensual: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/955ade5949acd1f83d134e226815101b_images2.jpg",
  reflexology: "https://media.base44.com/images/public/6b2699cfb39dc370566309aa/1ff95d196a82c58b6af1eb9f7c39be43_generated_image.png",
  tantric: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/18ac9a24aed707328572a9eaadfe6903_Nuru-Massage-Therapy.webp",
  nuru: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/e9df882a4a9740128624dd0e1d694e6a_maxresdefault_2.jpg",
  premiumNuru: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/66ebb3a9158c158e7d0f93f5c53fb70c_images6.jpg",
  double: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/25387ee8092b4915ffb5ec6ffa0ab6e3_images.jpg",
  wax: "https://media.base44.com/images/public/6b2699cfb39dc370566309aa/ff3ce5e134a82013bc903524bdd45246_generated_image.png",
  manicure: "https://media.base44.com/images/public/6b2699cfb39dc370566309aa/4a570d77108474d1ec8401c5246d6b3e_generated_image.png",
  pedicure: "https://media.base44.com/images/public/6b2699cfb39dc370566309aa/a4fdc2c43e80a54a4f6adf9d6bf58a62_generated_image.png",
  escortIndividual: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/876010bc6753e3240fcd3079a482deae_Nuru-Cover.png",
  escortIndividualAlt: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/c786ff56c70a60086451a7978b3e2b9e_images5.jpg",
  escortCorporate: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/d35031d5afcb71bb8a594be01cf40ec7_Inline-image-3-3000x2000.webp",
  escortCorporateAlt: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/5fcd027691254f333ca811eadef7026e_images4.jpg"
};

export const serviceCategories = [
  { id: "massage", name: "Massage Services", slug: "massage-services", description: "Signature massages for tension, recovery and deep relaxation" },
  { id: "nuru", name: "Nuru Massage", slug: "nuru-massage", description: "Our slippery, body-to-body signature ritual" },
  { id: "double", name: "Double Massage (4 Hands)", slug: "double-massage", description: "Two therapists working in perfect sync" },
  { id: "escort", name: "Escort Services", slug: "escort-services", description: "Discreet, elegant companionship for any occasion" },
  { id: "grooming", name: "Grooming & Waxing Services", slug: "grooming-services", description: "Precision grooming in a private Sandton suite" }
];

export const services = [
  {
    id: 1, title: "Swedish Massage",
    description: "Slow, flowing strokes with warm oil ease surface tension and quiet a busy mind. Our Swedish massage is the reset after a heavy month, blending gentle pressure with an unhurried, almost meditative rhythm in a private suite.",
    seoDescription: "Relaxing Swedish massage in Sandton with warm oils and slow, flowing strokes. From R600 for 30 minutes. Book Starr Spa on WhatsApp today.",
    price: "R1000", duration: "60 min",
    image: IMG.swedish,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 2, title: "Deep Tissue Massage",
    description: "Firm, deliberate pressure works through the deeper muscle layers to unlock knots in the back, shoulders and neck. Built for gym-goers, desk workers and anyone carrying tension a light massage simply cannot reach.",
    seoDescription: "Deep tissue massage in Sandton for stubborn knots in the back, neck and shoulders. Firm, focused pressure from R600. Book with Starr Spa.",
    price: "R1000", duration: "60 min",
    image: IMG.deepTissue,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 3, title: "Sensual Massage",
    description: "A slow-burning full-body massage that layers warm oils, feather-light touch and confident pressure to awaken the senses. For men who want real relaxation with an unmistakably sensual edge.",
    seoDescription: "Sensual full-body massage in Sandton blending warm oils and slow, confident touch. Private and discreet, from R600. WhatsApp Starr Spa to book.",
    price: "R1000", duration: "60 min",
    image: IMG.sensual,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 4, title: "Reflexology",
    description: "Skilled thumbs map the pressure points of the feet to calm the nervous system and rebalance the whole body. A quiet, grounding session that leaves you lighter on your feet and clearer in the head.",
    seoDescription: "Reflexology foot massage in Sandton to calm the nervous system and ease stress. Private sessions from R600 at Starr Spa, Johannesburg.",
    price: "R1000", duration: "60 min",
    image: IMG.reflexology,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 6, title: "Lingam & Tantric Massage",
    description: "An unhurried tantric session combining breathwork, ritual touch and targeted lingam massage to release stored tension. Slow, respectful and completely private, always guided at your pace.",
    seoDescription: "Tantric and lingam massage in Sandton: breathwork, ritual touch and deep release in a private suite. From R600, discreetly booked on WhatsApp.",
    price: "R1000", duration: "60 min",
    image: IMG.tantric,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "massage"
  },
  {
    id: 5, title: "Nuru (Body on Body) Massage",
    description: "Our signature Japanese body-on-body massage uses a silky, ultra-slippery gel so your therapist glides seamlessly across every muscle. Warm, weightless and nothing like a standard spa menu item.",
    seoDescription: "Authentic Nuru body-on-body massage in Sandton using warming gel and seamless full-body contact. Signature Starr Spa ritual from R600.",
    price: "R1000", duration: "60 min",
    image: IMG.nuru,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "nuru"
  },
  {
    id: 15, title: "Premium Nuru Experience",
    description: "The full Nuru ritual, extended: heated table, premium gel, low light and ninety uninterrupted minutes of body-to-body flow. Our most requested indulgence for guests who would rather not watch a clock.",
    seoDescription: "Premium 90-minute Nuru experience in Sandton with heated table and premium gel. Starr Spa's most indulgent body-to-body ritual.",
    price: "R1400", duration: "90 min",
    image: IMG.premiumNuru,
    priceOptions: [{ duration: "30 min", price: "R600" }, { duration: "60 min", price: "R1000" }, { duration: "90 min", price: "R1400" }, { duration: "120 min", price: "R1800" }],
    category: "nuru"
  },
  {
    id: 7, title: "Double Massage (4 Hands)",
    description: "Two therapists, one rhythm. Four hands move in sync across your back, shoulders and legs for a layered sensation no single therapist can copy. Chosen for celebrations, milestones, or simply because you can.",
    seoDescription: "Four-hands double massage in Sandton with two therapists working in sync. The ultimate luxury treatment at Starr Spa, from R1200.",
    price: "R2000", duration: "60 min",
    image: IMG.double,
    priceOptions: [{ duration: "30 min", price: "R1200" }, { duration: "60 min", price: "R2000" }, { duration: "90 min", price: "R2800" }, { duration: "120 min", price: "R3600" }],
    category: "double"
  },
  {
    id: 9, title: "Hollywood Wax / Body Shave",
    description: "A precise, hygienic Hollywood wax and smooth body shave handled by an experienced grooming specialist. Warm wax, fresh linen and a private room make the whole appointment quicker and far more comfortable than you expect.",
    seoDescription: "Hollywood wax and body shave for men in Sandton. Professional, hygienic grooming in a private suite at Starr Spa, 45 minutes for R600.",
    price: "R600", duration: "45 min",
    image: IMG.wax,
    category: "grooming"
  },
  {
    id: 10, title: "Manicure & Hand Massage",
    description: "Clean lines, healthy cuticles and a hand massage that melts away keyboard tension. A short, sharp grooming appointment that still feels like a proper treat.",
    seoDescription: "Men's manicure with a relaxing hand massage in Sandton. Neat nails and softer hands in 45 minutes at Starr Spa for R400.",
    price: "R400", duration: "45 min",
    image: IMG.manicure,
    category: "grooming"
  },
  {
    id: 11, title: "Pedicure & Foot Massage",
    description: "A warm soak, careful nail shaping and a firm foot massage that eases tired arches. Ideal after a long day on your feet or the day before a big occasion.",
    seoDescription: "Men's pedicure with therapeutic foot massage in Sandton. Warm soak, neat nails and eased arches at Starr Spa for R600.",
    price: "R600", duration: "60 min",
    image: IMG.pedicure,
    category: "grooming"
  },
  {
    id: 12, title: "Individual Escort Service",
    description: "Elegant, well-briefed companionship for dinners, premieres, weddings and private occasions. Your companion arrives on time, dressed for the setting, and knows exactly when to be present and when to step back.",
    seoDescription: "Discreet individual escort companionship in Sandton and Johannesburg for dinners, weddings and private occasions. Half day from R3500.",
    price: "R3500", duration: "Half Day (4h)",
    image: IMG.escortIndividual,
    secondaryImage: IMG.escortIndividualAlt,
    priceOptions: [{ duration: "Half Day (up to 4 hours)", price: "R3500" }, { duration: "Full Day (up to 8 hours)", price: "R6000" }, { duration: "Night Outing (from 7pm)", price: "R4000" }],
    category: "escort"
  },
  {
    id: 13, title: "Corporate Escort Service",
    description: "A polished companion for conferences, client dinners, gala evenings and networking events. Confident conversation, impeccable presentation and complete discretion, tailored to the tone of your engagement.",
    seoDescription: "Corporate escort companionship in Sandton for conferences, client dinners and gala evenings. Professional, discreet, from R3500 per half day.",
    price: "R3500", duration: "Half Day (4h)",
    image: IMG.escortCorporate,
    secondaryImage: IMG.escortCorporateAlt,
    priceOptions: [{ duration: "Half Day (up to 4 hours)", price: "R3500" }, { duration: "Full Day (up to 8 hours)", price: "R6000" }, { duration: "Night Outing (from 7pm)", price: "R4000" }],
    category: "escort"
  }
];