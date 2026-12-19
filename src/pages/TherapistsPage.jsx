import React, { useState, useCallback, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { MessageCircle, Phone, ChevronLeft, ChevronRight, X, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import { therapists } from "@/data/therapistData";
import { spaInfo } from "@/data/spaInfoData";
import { SITE_URL, BRAND, KEYWORDS, breadcrumbSchema } from "@/lib/seo";

export default function TherapistsPage() {
  const [lightbox, setLightbox] = useState(null); // { therapistIndex, imageIndex }

  const openLightbox = (ti, ii = 0) => setLightbox({ therapistIndex: ti, imageIndex: ii });
  const closeLightbox = () => setLightbox(null);

  const prev = useCallback(() => {
    if (!lightbox) return;
    setLightbox(l => ({ ...l, imageIndex: Math.max(0, l.imageIndex - 1) }));
  }, [lightbox]);

  const next = useCallback(() => {
    if (!lightbox) return;
    setLightbox(l => ({ ...l, imageIndex: Math.min(0, l.imageIndex + 1) }));
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const handler = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, prev, next]);

  return (
    <>
      <Helmet>
        <title>Our Therapists & Companions in Sandton | Starr Spa</title>
        <meta name="description" content="Meet the Starr Spa therapists and companions in Sandton City. Browse profiles, photos, expertise and services, then book your favourite discreetly on WhatsApp." />
        <meta name="keywords" content={KEYWORDS.therapists} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/therapists`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:title" content="Our Therapists & Companions in Sandton | Starr Spa" />
        <meta property="og:description" content="Browse the Starr Spa team: photos, specialties and services. Book discreetly on WhatsApp." />
        <meta property="og:image" content={therapists[0].image} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/therapists`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={therapists[0].image} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Starr Spa therapists and companions",
          itemListElement: therapists.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.name,
            description: `${t.name} – ${t.specialty} at Starr Spa, Sandton`,
            url: `${SITE_URL}/therapists/${t.name.toLowerCase().replace(/\s+/g, "-")}`
          }))
        })}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Therapists", path: "/therapists" }
        ]))}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img src={therapists[0].image}
            alt="Our Expert Therapists" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 flex items-center justify-center">
            <div className="text-center px-4">
              <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">Our Team</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Expert Therapists</h1>
              <p className="text-gray-300 max-w-xl mx-auto">Skilled, professional & dedicated to your ultimate relaxation experience.</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-wrap justify-center gap-4">
            {therapists.map((t, ti) => (
              <div key={t.id} className="relative group rounded-lg overflow-hidden bg-gray-900 w-[calc(50%-0.5rem)] sm:w-[220px] lg:w-[240px]">
                <Link to={`/therapists/${t.name.toLowerCase()}`}>
                  <img src={t.image} alt={`${t.name} massage therapist Sandton`} className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                </Link>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-brand-500 text-xs mb-2">{t.specialty}</p>
                  <Link
                    to={`/therapists/${t.name.toLowerCase()}`}
                    className="flex items-center gap-1 text-xs bg-brand-500 text-black font-bold px-3 py-1.5 rounded hover:bg-brand-400 transition-colors w-fit"
                  >
                    <Eye className="w-3 h-3" /> View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-gray-900 rounded-xl p-8 text-center border border-brand-500/20">
            <h2 className="text-2xl font-bold text-white mb-3">Request Full Therapist Profiles</h2>
            <p className="text-gray-400 mb-6">To protect the privacy of our therapists, full profiles and images are shared exclusively via our customer service line.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                className="bg-brand-500 text-black font-bold px-6 py-3 rounded hover:bg-brand-400 transition-colors flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </a>
              <a href={`tel:${spaInfo.phone}`}
                className="border border-gray-600 text-white font-semibold px-6 py-3 rounded hover:border-brand-500 hover:text-brand-500 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" /> {spaInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-4 right-4 text-white hover:text-brand-500 p-2"><X className="w-6 h-6" /></button>
          <div className="relative max-w-md mx-4" onClick={e => e.stopPropagation()}>
            <img src={therapists[lightbox.therapistIndex].image} alt={therapists[lightbox.therapistIndex].name} className="rounded-lg max-h-[80vh] object-contain" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-white font-semibold">{therapists[lightbox.therapistIndex].name}</p>
              <p className="text-brand-500 text-sm">{therapists[lightbox.therapistIndex].specialty}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}