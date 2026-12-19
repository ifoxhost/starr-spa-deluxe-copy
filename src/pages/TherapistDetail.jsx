import React, { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MessageCircle, Phone, Star, ChevronRight, ArrowLeft, CheckCircle, X } from "lucide-react";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import TherapistCard from "@/components/spa/TherapistCard";
import { therapists, disabledTherapistSlugs } from "@/data/therapistData";
import { services } from "@/data/serviceData";
import { spaInfo } from "@/data/spaInfoData";
import { SITE_URL, breadcrumbSchema } from "@/lib/seo";

const expertiseToSlug = {
  "Swedish Massage": "swedish-massage",
  "Deep Tissue": "deep-tissue-massage",
  "Sensual Massage": "sensual-massage",
  "Reflexology": "reflexology",
  "Nuru Massage": "nuru-body-on-body-massage",
  "Premium Nuru Experience": "premium-nuru-experience",
  "Tantric Massage": "lingam-tantric-massage",
  "Lingam Massage": "lingam-tantric-massage",
  "Stress Management": null,
  "Therapeutic Massage": null,
  "Stress Relief": null,
  "Body-to-Body": null,
};

const serviceDescriptions = {
  "Swedish Massage": "Gentle full-body relaxation improving circulation and melting away stress.",
  "Deep Tissue": "Targeted relief for chronic tension in deeper muscle layers.",
  "Sensual Massage": "Full-body arousal of the senses with deeply relaxing technique.",
  "Reflexology": "Pressure-point therapy on the feet promoting whole-body wellness.",
  "Nuru Massage": "Signature Japanese body-on-body technique with special gel.",
  "Premium Nuru Experience": "Enhanced Nuru with premium gel, heated tables, and extended care.",
  "Tantric Massage": "Ancient tantric practices combined with sensual modern techniques.",
  "Lingam Massage": "Sacred tantric practice focusing on masculine energy and deep release.",
  "Stress Management": "Holistic approach to reducing physical and mental stress.",
  "Therapeutic Massage": "Professional therapeutic treatment for muscle recovery and relief.",
  "Stress Relief": "Targeted relaxation techniques to dissolve tension.",
  "Body-to-Body": "Intimate full-body contact massage for ultimate sensory relaxation.",
  "BDSM (Domination & Submission)": "Safe, consensual power play as your dominant or your submissive, always at your pace.",
  "GFE": "Warm girlfriend experience: unhurried company, affection and protected play.",
};

function Lightbox({ images, index, name, onClose, onPrev, onNext }) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black flex flex-col"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" onClick={e => e.stopPropagation()}>
        <span className="text-gray-400 text-sm">{index + 1} / {images.length}</span>
        <button onClick={onClose} className="text-white p-1">
          <X className="w-7 h-7" />
        </button>
      </div>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-0" onClick={e => e.stopPropagation()}>
        <img
          src={images[index]}
          alt={`${name} photo ${index + 1}`}
          className="max-h-full max-w-full object-contain rounded-lg"
          style={{ maxHeight: 'calc(100vh - 120px)' }}
        />
      </div>

      {/* Nav arrows */}
      {images.length > 1 && (
        <div className="flex justify-between px-6 py-4 flex-shrink-0" onClick={e => e.stopPropagation()}>
          <button
            onClick={onPrev}
            className="bg-gray-800 text-white px-6 py-3 rounded-full text-xl font-bold hover:bg-brand-500 hover:text-black transition-colors"
          >‹ Prev</button>
          <button
            onClick={onNext}
            className="bg-gray-800 text-white px-6 py-3 rounded-full text-xl font-bold hover:bg-brand-500 hover:text-black transition-colors"
          >Next ›</button>
        </div>
      )}
    </div>
  );
}

function GalleryScroller({ images, name }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <div>
        <h2 className="text-brand-500 text-xs uppercase tracking-widest mb-4">Photo Gallery</h2>
        {/* Horizontally scrollable row, touch-friendly */}
        <div
          className="flex gap-3 pb-3"
          style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}
        >
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setLightboxIndex(i)}
              className="flex-shrink-0 rounded-xl overflow-hidden border border-gray-800 hover:border-brand-500/50 transition-colors"
              style={{ width: 120, height: 160 }}
            >
              <img
                src={src}
                alt={`${name} photo ${i + 1}`}
                className="w-full h-full object-cover"
                style={{ display: 'block' }}
              />
            </button>
          ))}
        </div>
        <p className="text-gray-500 text-xs mt-1">Tap any photo to view full size</p>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          name={name}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
        />
      )}
    </>
  );
}

export default function TherapistDetail() {
  const { name } = useParams();
  const slug = name?.toLowerCase().replace(/\s+/g, "-");

  if (disabledTherapistSlugs.includes(slug)) {
    return <Navigate to="/therapists" replace />;
  }

  const therapist = therapists.find(
    (t) => t.name.toLowerCase() === name?.toLowerCase() ||
           t.name.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!therapist) {
    return <Navigate to="/therapists" replace />;
  }

  const therapistSlug = therapist.name.toLowerCase().replace(/\s+/g, "-");
  const canonicalUrl = `${SITE_URL}/therapists/${therapistSlug}`;
  const metaTitle = `${therapist.name} – Luxury Massage Therapist in Sandton | Starr Spa`;
  const metaDesc = `Book a session with ${therapist.name} at Starr Spa in Sandton. Specialising in ${therapist.specialty}. Expert in: ${therapist.expertise.join(", ")}.`;

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": therapist.name,
    "jobTitle": "Massage Therapist",
    "description": therapist.bio,
    "image": therapist.image,
    "worksFor": {
      "@type": "LocalBusiness",
      "name": "Starr Spa",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Sandton",
        "addressRegion": "Gauteng",
        "addressCountry": "ZA"
      }
    },
    "knowsAbout": therapist.expertise,
    "url": canonicalUrl
  };

  const allGalleryImages = [
    therapist.image,
    therapist.secondaryImage,
    ...(therapist.galleryImages || [])
  ].filter(Boolean);

  const therapistVideos = therapist.videos || (therapist.video ? [therapist.video] : []);

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="keywords" content={`${therapist.name}, massage therapist Sandton, ${therapist.expertise.join(", ")}, sensual massage Johannesburg`} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:image" content={therapist.image} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schemaJson)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Therapists", path: "/therapists" },
          { name: therapist.name, path: `/therapists/${therapistSlug}` }
        ]))}</script>
      </Helmet>

      <Navbar />
      <WhatsAppButton />

      <div className="bg-black min-h-screen" style={{ paddingTop: 64 }}>

        {/* Back link */}
        <div className="px-4 pt-4 pb-2">
          <Link
            to="/therapists"
            className="inline-flex items-center gap-1 text-gray-400 hover:text-brand-500 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> All Therapists
          </Link>
        </div>

        <div className="max-w-5xl mx-auto px-4 pb-16">
          {/* On mobile: stack vertically. On lg: side by side */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 lg:items-start">

            {/* Profile card */}
            <div className="w-full lg:w-72 lg:flex-shrink-0 lg:sticky lg:top-24">
              <div className="bg-gray-900 rounded-2xl overflow-hidden border border-brand-500/20">
                {/* Profile image: fixed height on mobile, no overflow */}
                <div className="w-full overflow-hidden" style={{ height: 280 }}>
                  <img
                    src={therapist.image}
                    alt={therapist.name}
                    className="w-full h-full object-cover object-top"
                    style={{ display: 'block' }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold text-white">{therapist.name}</h1>
                    {therapist.badge && (
                      <span className="text-xs bg-pink-600 text-white font-semibold px-2 py-0.5 rounded-full">{therapist.badge}</span>
                    )}
                  </div>
                  <p className="text-brand-500 text-sm mb-3">{therapist.specialty}</p>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-500 text-brand-500" />
                    ))}
                  </div>
                  {therapist.escortServices && (
                    <span className="inline-block bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs px-3 py-1 rounded-full mb-4">
                      ✦ Escort Services Available
                    </span>
                  )}
                  <div className="space-y-2">
                    <a
                      href={`https://wa.me/${spaInfo.phoneRaw}?text=Hi, I'd like to book a session with ${therapist.name}`}
                      target="_blank" rel="noreferrer"
                      className="w-full bg-brand-500 text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-400 transition-colors text-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Book via WhatsApp
                    </a>
                    <a
                      href={`tel:${spaInfo.phone}`}
                      className="w-full border border-gray-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:border-brand-500 hover:text-brand-500 transition-colors text-sm"
                    >
                      <Phone className="w-4 h-4" /> {spaInfo.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 min-w-0 space-y-8">

              {/* About */}
              <div>
                <p className="text-brand-500 text-xs uppercase tracking-widest mb-1">About {therapist.name}</p>
                <h2 className="text-2xl font-bold text-white mb-3">Meet {therapist.name}</h2>
                <p className="text-gray-300 leading-relaxed">{therapist.bio}</p>
                <p className="text-gray-400 leading-relaxed mt-3 text-sm">
                  Based at Starr Spa in Sandton, Johannesburg, {therapist.name} delivers an unmatched level of care,
                  discretion, and sensual expertise. Every session is tailored to the individual client's needs.
                </p>
              </div>

              {/* Videos */}
              {therapistVideos.length > 0 && (
                <div>
                  <h2 className="text-brand-500 text-xs uppercase tracking-widest mb-4">
                    {therapistVideos.length > 1 ? "Videos" : "Video"}
                  </h2>
                  <div className="space-y-3">
                    {therapistVideos.map((src, i) => (
                      <video
                        key={i}
                        src={src}
                        poster={therapist.image}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full rounded-xl border border-gray-800 bg-black"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Photo Gallery */}
              {allGalleryImages.length > 1 && (
                <GalleryScroller images={allGalleryImages} name={therapist.name} />
              )}

              {/* Expertise */}
              <div>
                <h2 className="text-brand-500 text-xs uppercase tracking-widest mb-4">Areas of Expertise</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {therapist.expertise.map((skill) => (
                    <div key={skill} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-white font-semibold text-sm">{skill}</p>
                          <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                            {serviceDescriptions[skill] || "Professional therapeutic technique."}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <h2 className="text-brand-500 text-xs uppercase tracking-widest mb-4">Services Offered</h2>
                <div className="space-y-2">
                  {therapist.expertise
                    .filter(e => expertiseToSlug[e])
                    .map((skill) => {
                      const svc = services.find(s =>
                        s.title.toLowerCase().includes(skill.toLowerCase().split(" ")[0]) ||
                        skill.toLowerCase().includes(s.title.toLowerCase().split(" ")[0])
                      );
                      return (
                        <Link
                          key={skill}
                          to={`/services/${expertiseToSlug[skill]}`}
                          className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 hover:border-brand-500/50 hover:bg-gray-800 transition-all group"
                        >
                          <div className="min-w-0 mr-2">
                            <p className="text-white font-semibold text-sm group-hover:text-brand-400 transition-colors">{skill}</p>
                            {svc && (
                              <p className="text-gray-400 text-xs mt-0.5">From {svc.price} · {svc.duration}</p>
                            )}
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-brand-500 transition-colors flex-shrink-0" />
                        </Link>
                      );
                    })}
                </div>
              </div>

              {/* Why book */}
              <div className="bg-gray-900 border border-brand-500/20 rounded-2xl p-5">
                <h2 className="text-white font-bold text-lg mb-4">Why Book with {therapist.name}?</h2>
                <ul className="space-y-3 text-gray-300 text-sm">
                  {[
                    "100% professional, discreet, and confidential sessions",
                    "Tailored massage experience based on your personal preferences",
                    "Premium massage oils and high-quality products used",
                    "Located in the heart of Sandton — easy access, secure parking",
                    "Available 7 days a week including weekends and evenings",
                  ].map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-brand-500 flex-shrink-0 mt-0.5">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-brand-600/20 to-brand-500/10 border border-brand-500/30 rounded-2xl p-5 text-center">
                <h2 className="text-xl font-bold text-white mb-2">Ready to Book with {therapist.name}?</h2>
                <p className="text-gray-400 mb-4 text-sm">
                  Secure your session now. Sessions available 7 days a week at our Sandton location.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={`https://wa.me/${spaInfo.phoneRaw}?text=Hi, I'd like to book a session with ${therapist.name}`}
                    target="_blank" rel="noreferrer"
                    className="bg-brand-500 text-black font-bold px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-400 transition-colors text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Book Now on WhatsApp
                  </a>
                  <Link
                    to="/therapists"
                    className="border border-gray-600 text-white px-6 py-3 rounded-lg hover:border-brand-500 hover:text-brand-500 transition-colors text-sm font-semibold"
                  >
                    View All Therapists
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Other Therapists */}
        <div className="bg-gray-950 py-12 px-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-brand-500 text-xs uppercase tracking-widest mb-2">Our Team</p>
              <h2 className="text-2xl font-bold text-white">Meet Our Other Therapists</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {therapists
                .filter(t => t.name.toLowerCase() !== therapist.name.toLowerCase())
                .map(t => (
                  <div key={t.id} className="w-[calc(50%-0.375rem)] sm:w-[220px] lg:w-[240px]">
                    <TherapistCard therapist={t} />
                  </div>
                ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/therapists"
                className="border border-brand-500 text-brand-500 font-semibold px-8 py-3 rounded hover:bg-brand-500 hover:text-black transition-colors inline-block"
              >
                View All Therapists
              </Link>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}