const KINKY = {
  maskRedHeels: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/6f5d51ec82912a4d58f59aa938c14c20_WhatsAppImage2026-12-13at163335.jpeg",
  maskBW: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/ff2d5d64ed36c04fb9f41f4f4c039d0e_WhatsAppImage2026-12-13at163334.jpeg",
  roses: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/007b0c37bb12a92bbc2b5e692c24007c_WhatsAppImage2026-12-13at163333.jpeg",
  video: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/e1180088f4c8d1a9bf89a1226b53ea1e_WhatsAppVideo2026-12-13at163344.mp4"
};

const TODAY = {
  heels: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/876010bc6753e3240fcd3079a482deae_Nuru-Cover.png",
  heelsBW: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/c786ff56c70a60086451a7978b3e2b9e_images5.jpg",
  bedroomBW: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/d35031d5afcb71bb8a594be01cf40ec7_Inline-image-3-3000x2000.webp",
  chair: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/5fcd027691254f333ca811eadef7026e_images4.jpg",
  flowers: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/955ade5949acd1f83d134e226815101b_images2.jpg",
  pink: "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/08f987ff9cdc6bde1d0fe6473cdf73d9_images3.jpg"
};

export const therapists = [
  {
    id: 1,
    name: "Kinky",
    specialty: "Sensual, Nuru & BDSM",
    image: KINKY.maskRedHeels,
    secondaryImage: KINKY.maskBW,
    video: KINKY.video,
    galleryImages: [
      KINKY.roses,
      KINKY.maskBW,
      TODAY.heels,
      TODAY.bedroomBW,
      TODAY.chair,
      TODAY.flowers,
      TODAY.pink,
      TODAY.heelsBW
    ],
    bio: "Kinky is a confident, playful therapist and companion with a taste for latex, red heels and a little theatre. She works at the pressure you ask for, weaving high sensual body-to-body slides and an erotic lingam massage into the session, and she is equally at home as your dominant or your submissive. Safe, consensual play only, always with protection.",
    expertise: [
      "Sensual Massage",
      "Nuru Massage",
      "Body-to-Body",
      "Lingam Massage",
      "BDSM (Domination & Submission)",
      "GFE"
    ],
    escortServices: true,
    badge: "New"
  }
];

// Slugs of disabled/removed therapists — used to redirect old URLs to /therapists
export const disabledTherapistSlugs = [
  "sasha", "diamond", "candy", "bella",
  "victoria", "chantelle", "michelle", "stacy", "barbie-doll", "lollipop", "exotic-luna"
];