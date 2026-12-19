import React from "react";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, Calendar, Briefcase, Users } from "lucide-react";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import ServiceCard from "@/components/spa/ServiceCard";
import TherapistsGallerySection from "@/components/spa/TherapistsGallerySection";
import { services } from "@/data/serviceData";
import { therapists } from "@/data/therapistData";
import { spaInfo } from "@/data/spaInfoData";
import { SITE_URL, BRAND, KEYWORDS, breadcrumbSchema } from "@/lib/seo";

const escortServices = services.filter(s => s.category === "escort");
const escortTherapists = therapists.filter(t => t.escortServices);

export default function EscortServicesPage() {
  return (
    <>
      <Helmet>
        <title>Escort & Companion Services in Sandton | GFE Bookings | Starr Spa</title>
        <meta name="description" content="Discreet escort and GFE companionship in Sandton and Johannesburg for dinners, corporate functions and private occasions. Half day, full day and evening bookings." />
        <meta name="keywords" content={KEYWORDS.escorts} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/escort-services`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:title" content="Escort & Companion Services in Sandton | Starr Spa" />
        <meta property="og:description" content="Professional, discreet companionship for dinners, corporate events and private occasions across Sandton and Johannesburg." />
        <meta property="og:image" content={escortServices[0]?.image} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/escort-services`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Escort & Companion Services in Sandton | Starr Spa" />
        <meta name="twitter:description" content="Discreet GFE and escort companionship in Sandton City, Johannesburg." />
        <meta name="twitter:image" content={escortServices[0]?.image} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Starr Spa Escort & Companion Services",
          serviceType: "Escort and companion service",
          description: "Discreet escort companionship in Sandton and Johannesburg for dinners, corporate functions and private occasions.",
          image: escortServices[0]?.image,
          url: `${SITE_URL}/escort-services`,
          areaServed: "Sandton, Johannesburg, South Africa",
          provider: {
            "@type": "HealthAndBeautyBusiness",
            name: "Starr Spa",
            telephone: "+27736181115",
            email: "info@starr-spa.co.za",
            url: SITE_URL
          },
          offers: {
            "@type": "Offer",
            price: "3500",
            priceCurrency: "ZAR",
            availability: "https://schema.org/InStock"
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Escort Services", path: "/escort-services" }
        ]))}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        {/* Hero */}
        <div className="relative py-24 px-4">
          <div className="absolute inset-0">
            <img src={escortServices[0]?.image}
              alt="Escort services" className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black" />
          </div>
          <div className="relative max-w-3xl mx-auto text-center">
            <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">Premium Services</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Escort Services</h1>
            <p className="text-gray-300 text-lg mb-8">
              Elegant companionship for dinners, corporate functions and private occasions across Sandton and Johannesburg. Punctual, discreet and matched to the setting, whether the night calls for boardroom polish or quiet charm.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                className="bg-brand-500 text-black font-bold px-8 py-4 rounded hover:bg-brand-400 transition-colors flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> Book via WhatsApp
              </a>
              <a href={`tel:${spaInfo.phone}`}
                className="border border-white text-white font-bold px-8 py-4 rounded hover:bg-white hover:text-black transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" /> Call to Book
              </a>
            </div>
          </div>
        </div>

        {/* Features */}
        <section className="bg-gray-950 py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-10">What Our Escort Services Include</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: <Users className="w-8 h-8" />, title: "Social Events", desc: "A poised companion for dinners, parties, weddings and premieres, briefed on the guest list and dress code" },
                { icon: <Briefcase className="w-8 h-8" />, title: "Corporate Functions", desc: "Confident, well-presented company for conferences, client dinners and networking evenings" },
                { icon: <Calendar className="w-8 h-8" />, title: "Personal Companionship", desc: "Quietly discreet company for private outings, travel and occasions where appearances matter" },
              ].map((f, i) => (
                <div key={i} className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800">
                  <div className="text-brand-500 flex justify-center mb-4">{f.icon}</div>
                  <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                  <p className="text-gray-400 text-sm">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-black py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Our Escort Services</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {escortServices.map(s => <ServiceCard key={s.id} {...s} />)}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-gray-950 py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Escort Service Pricing</h2>
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
              <table className="w-full">
                <thead>
                  <tr className="bg-brand-500 text-black">
                    <th className="p-4 text-left font-bold">Duration</th>
                    <th className="p-4 text-left font-bold">Description</th>
                    <th className="p-4 text-right font-bold">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[["Half Day", "Up to 4 hours", "R4000"], ["Full Day", "Up to 6 hours", "R5000"], ["Night Outing", "From 7 PM", "R5000"]].map(([d, desc, p]) => (
                    <tr key={d} className="text-gray-300">
                      <td className="p-4 font-medium text-white">{d}</td>
                      <td className="p-4 text-gray-400 text-sm">{desc}</td>
                      <td className="p-4 text-right text-brand-500 font-bold">{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 text-gray-500 text-sm bg-black/30">
                All bookings must be made in advance. Special requests available upon discussion.
              </div>
            </div>
          </div>
        </section>

        {/* Booking Info */}
        <section className="bg-black py-16 px-4">
          <div className="max-w-3xl mx-auto bg-gray-900 rounded-xl p-8 border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Booking Information</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-brand-500 font-semibold mb-3">Booking Policy</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• All bookings must be made at least 24 hours in advance</li>
                  <li>• A 50% deposit is required to confirm your booking</li>
                  <li>• Special requests should be communicated during booking</li>
                  <li>• Cancellations must be made 12 hours before the appointment</li>
                </ul>
              </div>
              <div>
                <h3 className="text-brand-500 font-semibold mb-3">Discretion Policy</h3>
                <p className="text-gray-400 text-sm">We prioritize your privacy and maintain strict confidentiality regarding all client interactions. Our escorts are trained to maintain professional discretion at all times.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                className="bg-brand-500 text-black font-bold px-6 py-3 rounded hover:bg-brand-400 transition-colors flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> Book via WhatsApp
              </a>
              <a href={`tel:${spaInfo.phone}`}
                className="border border-gray-600 text-white font-semibold px-6 py-3 rounded hover:border-brand-500 hover:text-brand-500 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" /> Call to Book
              </a>
            </div>
          </div>
        </section>
      </div>

      <TherapistsGallerySection title="Our Available Companions" subtitle="Browse our selection of stunning, professional companions. Click any profile to view full details and arrange a booking." />

      <Footer />
    </>
  );
}