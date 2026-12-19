const BASE = "https://raw.githubusercontent.com/ifoxhost/gentlemen-spa-deluxe/main/public/lovable-uploads";

export const therapists = [
  {
    id: 2,
    name: "Victoria",
    specialty: "Swedish & Reflexology",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/fe950f479_Victoria.png",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/ac6486852_Victoria2.png",
    galleryImages: [
      `${BASE}/7c808e78-517c-44a0-92c3-911b6544f4e5.png`,
      `${BASE}/121423b6-6183-4861-8860-b6e22b5f8ad2.png`,
      `${BASE}/b0510b28-875a-4074-b0eb-487a8c6dfcd8.png`,
    ],
    bio: "Victoria specializes in Swedish massage and reflexology, using premium oils to enhance the sensual massage experience.",
    expertise: ["Swedish Massage", "Reflexology", "Sensual Massage", "Nuru Massage", "Stress Management"],
    escortServices: true
  },
  {
    id: 22,
    name: "Chantelle",
    specialty: "Sensual & Nuru Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/83939c105_chantelle.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/228dde80e_chantelle2.jpg",
    bio: "Chantelle is a passionate and skilled therapist who brings elegance and sensuality to every session, specialising in Nuru and tantric massage techniques.",
    expertise: ["Nuru Massage", "Premium Nuru Experience", "Sensual Massage", "Tantric Massage", "Swedish Massage"],
    escortServices: true
  },
  {
    id: 34,
    name: "Michelle",
    specialty: "Sensual & Erotic Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/ff1ad7862_MichelleFemale.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/92a3cd160_MichelleFemale2.jpg",
    bio: "Michelle is an alluring and passionate female therapist with a curvaceous figure and a natural gift for sensual touch, specialising in erotic and body-to-body massage experiences that stimulate all the senses.",
    expertise: ["Erotic Massage", "Sensual Massage", "Body-to-Body Massage", "Nuru Massage"],
    escortServices: true,
    badge: null
  },
  {
    id: 33,
    name: "Stacy",
    specialty: "Sensual & Erotic Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/07bb05885_Stacy.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/0a9bf9b43_Stacy2.jpg",
    bio: "Stacy is a bold and sensual female therapist who brings an irresistible energy to every session, specialising in erotic and body-to-body massage experiences designed to awaken the senses.",
    expertise: ["Erotic Massage", "Sensual Massage", "Body-to-Body Massage", "Nuru Massage"],
    escortServices: true,
    badge: null
  },
  {
    id: 32,
    name: "Barbie Doll",
    specialty: "Sensual & Body-to-Body Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/58fd028ec_Barbiedoll.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/2dfd2f33e_Barbiedoll2.jpg",
    bio: "Barbie Doll is a stunning and playful female therapist with a magnetic personality, specialising in sensual and body-to-body massage experiences that leave clients feeling utterly relaxed and revitalised.",
    expertise: ["Sensual Massage", "Body-to-Body Massage", "Nuru Massage", "Swedish Massage"],
    escortServices: true,
    badge: null
  },
  {
    id: 31,
    name: "Lollipop",
    specialty: "Sensual & Tantric Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/d975adcda_Lollipopshemale.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/f4df3b291_Lollipopshemale2.jpg",
    bio: "Lollipop is a vibrant and captivating shemale therapist who brings a unique and unforgettable energy to every session, specialising in sensual and tantric massage experiences.",
    expertise: ["Sensual Massage", "Tantric Massage", "Nuru Massage", "Swedish Massage"],
    escortServices: true,
    badge: "Shemale"
  },
  {
    id: 30,
    name: "Exotic Luna",
    specialty: "Sensual & Tantric Massage",
    image: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/607b4ee1a_a1.jpg",
    secondaryImage: "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/e3d661e35_a2.jpg",
    galleryImages: [
      "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/915cc3c83_a3.jpg",
      "https://media.base44.com/images/public/69bd7eac115462ac9ddb0ff1/9b852123a_a4.jpg",
    ],
    bio: "Exotic Luna brings an enchanting presence and expert touch to every session, specialising in sensual and tantric massage experiences.",
    expertise: ["Sensual Massage", "Tantric Massage", "Nuru Massage", "Swedish Massage"],
    escortServices: true
  },
];

// Slugs of disabled/removed therapists — used to redirect old URLs to /therapists
export const disabledTherapistSlugs = ["sasha", "diamond", "candy", "bella"];