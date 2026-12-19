import React, { useState, useCallback, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { MessageCircle, Phone, ChevronLeft, ChevronRight, X, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import { therapists } from "@/data/therapistData";
import { spaInfo } from "@/data/spaInfoData";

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
        <title>Our Expert Therapists | The Gentlemen Spa</title>
        <meta name="description" content="Meet our skilled massage therapists at The Gentlemen Spa, Sandton." />
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img src="https://raw.githubusercontent.com/ifoxhost/gentlemen-spa-deluxe/main/public/lovable-uploads/bd8b92f2-3250-44ef-b071-ee7e1f227f50.png"
            alt="Our Expert Therapists" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 flex items-center justify-center">
            <div className="text-center px-4">
              <p className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Our Team</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Expert Therapists</h1>
              <p className="text-gray-300 max-w-xl mx-auto">Skilled, professional & dedicated to your ultimate relaxation experience.</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {therapists.map((t, ti) => (
              <div key={t.id} className="relative group rounded-lg overflow-hidden bg-gray-900">
                <Link to={`/therapists/${t.name.toLowerCase()}`}>
                  <img src={t.image} alt={`${t.name} massage therapist Sandton`} className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                </Link>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-yellow-500 text-xs mb-2">{t.specialty}</p>
                  <Link
                    to={`/therapists/${t.name.toLowerCase()}`}
                    className="flex items-center gap-1 text-xs bg-yellow-500 text-black font-bold px-3 py-1.5 rounded hover:bg-yellow-400 transition-colors w-fit"
                  >
                    <Eye className="w-3 h-3" /> View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-gray-900 rounded-xl p-8 text-center border border-yellow-500/20">
            <h2 className="text-2xl font-bold text-white mb-3">Request Full Therapist Profiles</h2>
            <p className="text-gray-400 mb-6">To protect the privacy of our therapists, full profiles and images are shared exclusively via our customer service line.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                className="bg-yellow-500 text-black font-bold px-6 py-3 rounded hover:bg-yellow-400 transition-colors flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </a>
              <a href={`tel:${spaInfo.phone}`}
                className="border border-gray-600 text-white font-semibold px-6 py-3 rounded hover:border-yellow-500 hover:text-yellow-500 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" /> {spaInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-4 right-4 text-white hover:text-yellow-500 p-2"><X className="w-6 h-6" /></button>
          <div className="relative max-w-md mx-4" onClick={e => e.stopPropagation()}>
            <img src={therapists[lightbox.therapistIndex].image} alt={therapists[lightbox.therapistIndex].name} className="rounded-lg max-h-[80vh] object-contain" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-white font-semibold">{therapists[lightbox.therapistIndex].name}</p>
              <p className="text-yellow-500 text-sm">{therapists[lightbox.therapistIndex].specialty}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}