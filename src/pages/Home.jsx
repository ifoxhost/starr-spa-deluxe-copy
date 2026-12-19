import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Star, Shield, Clock, MapPin, ChevronDown } from "lucide-react";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import ServiceCard from "@/components/spa/ServiceCard";
import TherapistCard from "@/components/spa/TherapistCard";
import { services } from "@/data/serviceData";
import { therapists } from "@/data/therapistData";
import { spaInfo } from "@/data/spaInfoData";
import { SITE_URL, BRAND, KEYWORDS, businessSchema } from "@/lib/seo";

const HERO_SLIDES = [
  "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/25387ee8092b4915ffb5ec6ffa0ab6e3_images.jpg",
  "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/3650ce41a6dcef63b95c0553ec4d4122_tantricmassage.png",
  "https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/07ff3e40c413a8b59eabf3fb8bdbc79f_tips-for-your-first-erotic-massage-what.webp",
];

const testimonials = [
  { name: "James A.", occupation: "Executive", text: "The deep tissue massage was exceptional. The ambiance is truly luxurious and the service impeccable.", rating: 5 },
  { name: "Michael T.", occupation: "Athlete", text: "The sports massage has significantly improved my performance and recovery time. Absolutely worth every cent.", rating: 5 },
  { name: "David N.", occupation: "Entrepreneur", text: "A level of service unmatched in Johannesburg. I left feeling rejuvenated and stress-free.", rating: 5 },
];

export default function Home() {
  const featured = [...services.filter(s => s.category === "nuru"), ...services.filter(s => s.category === "massage")].slice(0, 6);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex(i => (i + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Starr Spa | Sensual & Nuru Massage in Sandton, Johannesburg</title>
        <meta name="description" content="Private luxury massage studio in Sandton City. Sensual, Nuru, tantric, deep tissue and four-hands massage, plus discreet companions. Open 7 days, book on WhatsApp." />
        <meta name="keywords" content={KEYWORDS.home} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:locale" content="en_ZA" />
        <meta property="og:title" content="Starr Spa | Sensual & Nuru Massage in Sandton, Johannesburg" />
        <meta property="og:description" content="Private luxury massage and sensual spa treatments in Sandton City. Nuru, tantric, deep tissue and four-hands massage with discreet companions." />
        <meta property="og:image" content={HERO_SLIDES[0]} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Starr Spa | Sensual & Nuru Massage in Sandton" />
        <meta name="twitter:description" content="Private luxury massage, Nuru and companion services in Sandton City, Johannesburg." />
        <meta name="twitter:image" content={HERO_SLIDES[0]} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            businessSchema,
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: BRAND,
              url: SITE_URL,
              inLanguage: "en-ZA",
              publisher: { "@id": `${SITE_URL}/#business` }
            },
            {
              "@type": "Service",
              name: "Sensual, Nuru and therapeutic massage in Sandton",
              serviceType: "Massage therapy",
              url: `${SITE_URL}/services`,
              provider: { "@id": `${SITE_URL}/#business` },
              areaServed: "Sandton, Johannesburg, South Africa",
              offers: {
                "@type": "Offer",
                priceCurrency: "ZAR",
                price: "700",
                availability: "https://schema.org/InStock"
              }
            }
          ]
        })}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((src, i) => (
            <img key={src} src={src} alt="Luxury spa"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === heroIndex ? "opacity-60" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black" />
        </div>
        <div className="relative text-center px-4 max-w-4xl mx-auto">
          <p className="text-brand-500 text-sm uppercase tracking-widest mb-4 font-medium">Sandton, Johannesburg</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Starr <span className="text-brand-500">Spa</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Experience exclusive luxury massage therapy tailored for the distinguished gentleman.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 w-full">
            <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
              className="bg-brand-500 text-black font-bold px-6 py-4 rounded hover:bg-brand-400 transition-colors flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" /> Book via WhatsApp
            </a>
            <a href={`tel:${spaInfo.phone}`}
              className="border border-white text-white font-bold px-6 py-4 rounded hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> {spaInfo.phone}
            </a>
          </div>
        </div>
        {/* Slide indicators */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setHeroIndex(i)}
              className={`rounded-full transition-all duration-300 ${i === heroIndex ? "bg-brand-500 w-8 h-3" : "bg-white/40 w-3 h-3 hover:bg-white/60"}`} />
          ))}
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-500 animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-gray-950 py-10 border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <Star className="w-6 h-6" />, label: "Premium Quality" },
            { icon: <Shield className="w-6 h-6" />, label: "100% Discreet" },
            { icon: <Clock className="w-6 h-6" />, label: "Open 7 Days" },
            { icon: <MapPin className="w-6 h-6" />, label: "Sandton CBD" },
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center gap-2 text-brand-500">
              {b.icon}
              <span className="text-gray-300 text-sm font-medium">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-black py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">About Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Experience True Luxury</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              At Starr Spa, we understand the modern gentleman's need for relaxation and rejuvenation. Our premium massage services are designed to provide an exceptional experience that combines therapeutic benefits with unparalleled luxury.
            </p>
            <ul className="space-y-3 mb-8">
              {["Expert therapists with years of specialized training", "Premium oils and therapeutic products", "Private luxury treatment rooms", "Personalized service tailored to your preferences"].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="text-brand-500 mt-1">✓</span> {item}
                </li>
              ))}
            </ul>
            <Link to="/services" className="bg-brand-500 text-black font-bold px-6 py-3 rounded hover:bg-brand-400 transition-colors inline-block">
              Discover Our Services
            </Link>
          </div>
          <div className="rounded-lg overflow-hidden shadow-2xl shadow-brand-500/10">
            <img src="https://base44.app/api/apps/6b2699cfb39dc370566309aa/files/mp/public/6b2699cfb39dc370566309aa/561cee8d6fda34681f08f30a4e3cbd53_WhatsAppImage2026-12-13at1629321.jpeg"
              alt="Starr at Starr Spa in Sandton" className="w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-950 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Premium Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Featuring our signature Nuru Massage — a unique Japanese technique using special gel for the ultimate sensual, full-body relaxation experience.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featured.map(s => <ServiceCard key={s.id} {...s} />)}
          </div>
          <div className="text-center">
            <Link to="/services" className="border border-brand-500 text-brand-500 font-semibold px-8 py-3 rounded hover:bg-brand-500 hover:text-black transition-colors inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Therapists section */}
      <section className="bg-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">Our Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Meet Our Expert Therapists</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Skilled, professional & dedicated to your ultimate relaxation. Click any therapist to view their full profile.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {therapists.map(t => (
              <div key={t.id} className="w-[calc(50%-0.5rem)] sm:w-[220px] lg:w-[240px]">
                <TherapistCard therapist={t} />
              </div>
            ))}
          </div>
          <div className="text-center flex flex-wrap justify-center gap-4">
            <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
              className="bg-brand-500 text-black font-bold px-6 py-3 rounded hover:bg-brand-400 transition-colors flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
            <Link to="/therapists" className="border border-brand-500 text-brand-500 font-semibold px-6 py-3 rounded hover:bg-brand-500 hover:text-black transition-colors">
              View All Therapists
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-950 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">Reviews</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <div className="flex text-brand-500 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.occupation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-500 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Ready to Experience Luxury?</h2>
          <p className="text-black/70 mb-8">Book your session today and indulge in the ultimate relaxation experience.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
              className="bg-black text-white font-bold px-8 py-4 rounded hover:bg-gray-900 transition-colors flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> Book via WhatsApp
            </a>
            <a href={`tel:${spaInfo.phone}`}
              className="border-2 border-black text-black font-bold px-8 py-4 rounded hover:bg-black hover:text-brand-500 transition-colors flex items-center gap-2">
              <Phone className="w-5 h-5" /> {spaInfo.phone}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}