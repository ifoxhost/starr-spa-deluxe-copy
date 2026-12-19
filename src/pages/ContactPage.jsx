import React from "react";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import { spaInfo } from "@/data/spaInfoData";
import TherapistsGallerySection from "@/components/spa/TherapistsGallerySection";
import { SITE_URL, BRAND, KEYWORDS, businessSchema, breadcrumbSchema } from "@/lib/seo";

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact & Book a Massage in Sandton | Starr Spa</title>
        <meta name="description" content="Call or WhatsApp Starr Spa on +27 73 618 1115 to book a massage or companion in Sandton City, Johannesburg. Private studio, open seven days a week." />
        <meta name="keywords" content={KEYWORDS.contact} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/contact`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:title" content="Contact & Book a Massage in Sandton | Starr Spa" />
        <meta property="og:description" content="Book a private massage or companion session at Starr Spa in Sandton. Call or WhatsApp +27 73 618 1115." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/contact`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" }
        ]))}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        <div className="bg-gray-950 py-20 px-4 text-center">
          <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact & Book</h1>
          <p className="text-gray-400 max-w-xl mx-auto">Ready to experience luxury? Contact us to book your session or ask any questions.</p>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
          {/* Contact cards */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-white font-bold text-lg mb-6">Contact Us</h2>
              <div className="space-y-4">
                <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 bg-green-500/10 border border-green-500/30 rounded-lg p-4 hover:bg-green-500/20 transition-colors group">
                  <div className="bg-green-500 p-3 rounded-full">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-green-400 font-semibold">WhatsApp</p>
                    <p className="text-gray-300 text-sm">{spaInfo.phone}</p>
                    <p className="text-gray-500 text-xs mt-1">Fastest response</p>
                  </div>
                </a>

                <a href={`tel:${spaInfo.phone}`}
                  className="flex items-center gap-4 bg-brand-500/10 border border-brand-500/30 rounded-lg p-4 hover:bg-brand-500/20 transition-colors">
                  <div className="bg-brand-500 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-brand-400 font-semibold">Call Us</p>
                    <p className="text-gray-300 text-sm">{spaInfo.phone}</p>
                    <p className="text-gray-500 text-xs mt-1">Direct booking</p>
                  </div>
                </a>

                <a href={`mailto:${spaInfo.email}`}
                  className="flex items-center gap-4 bg-gray-800 border border-gray-700 rounded-lg p-4 hover:bg-gray-700 transition-colors">
                  <div className="bg-gray-600 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <p className="text-gray-300 text-sm">{spaInfo.email}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-500" /> Location
              </h2>
              <p className="text-gray-400 mb-2">{spaInfo.location}</p>
              <p className="text-gray-500 text-sm">{spaInfo.note}</p>
            </div>

            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-500" /> Opening Hours
              </h2>
              <div className="space-y-3">
                {[
                  ["Monday – Saturday", "9:00 AM – 8:00 PM"],
                  ["Sunday", "9:00 AM – 4:00 PM"],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between items-center border-b border-gray-800 pb-2 last:border-0">
                    <span className="text-gray-300 text-sm">{day}</span>
                    <span className="text-brand-500 font-medium text-sm">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-500 rounded-xl p-6 text-center">
              <h3 className="text-black font-bold text-lg mb-2">Ready to Book?</h3>
              <p className="text-black/70 text-sm mb-4">WhatsApp is the fastest way to reach us and confirm your booking.</p>
              <a href={`https://wa.me/${spaInfo.phoneRaw}?text=Hi, I'd like to book a session at Starr Spa.`}
                target="_blank" rel="noreferrer"
                className="bg-black text-white font-bold px-6 py-3 rounded hover:bg-gray-900 transition-colors inline-flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <TherapistsGallerySection title="Choose Your Therapist" subtitle="Browse our team and book your preferred therapist directly via WhatsApp." />

      <Footer />
    </>
  );
}