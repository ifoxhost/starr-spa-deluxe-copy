import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import ServiceCard from "@/components/spa/ServiceCard";
import PriceMenuSection from "@/components/spa/PriceMenuSection";
import TherapistsGallerySection from "@/components/spa/TherapistsGallerySection";
import { services, serviceCategories } from "@/data/serviceData";
import { SITE_URL, BRAND, KEYWORDS, breadcrumbSchema } from "@/lib/seo";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all" ? services : services.filter(s => s.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Massage Menu & Prices in Sandton | Nuru, Sensual, 4 Hands | Starr Spa</title>
        <meta name="description" content="The full Starr Spa menu with prices: Swedish, deep tissue, sensual, reflexology, Nuru and four-hands massage from R700, plus grooming and companion services in Sandton." />
        <meta name="keywords" content={KEYWORDS.services} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/services`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:title" content="Massage Menu & Prices in Sandton | Starr Spa" />
        <meta property="og:description" content="Explore the full Starr Spa menu of massages, Nuru rituals, grooming and companion services in Sandton, Johannesburg." />
        <meta property="og:image" content={services[0].image} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/services`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Massage Menu & Prices in Sandton | Starr Spa" />
        <meta name="twitter:description" content="Nuru, sensual, deep tissue and four-hands massage prices at Starr Spa, Sandton City." />
        <meta name="twitter:image" content={services[0].image} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Starr Spa treatments",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: `${SITE_URL}/services/${s.title.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-').replace(/&/g, '-').replace(/[^\w-]/g, '').replace(/-+/g, '-')}`
          }))
        })}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" }
        ]))}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img src={services[0].image}
            alt="Our Premium Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 flex items-center justify-center">
            <div className="text-center px-4">
              <p className="text-brand-500 text-sm uppercase tracking-widest mb-3">What We Offer</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Premium Services</h1>
              <p className="text-gray-300 text-lg">Massage, Nuru rituals, grooming and companion services, all under one discreet roof.</p>
            </div>
          </div>
        </div>

        {/* Category filter */}
        <div className="sticky top-16 z-30 bg-black border-b border-gray-800 px-4 py-3">
          <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${activeCategory === "all" ? "bg-brand-500 text-black" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
              All Services
            </button>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${activeCategory === cat.id ? "bg-brand-500 text-black" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => <ServiceCard key={s.id} {...s} />)}
          </div>
        </div>
      </div>

      <PriceMenuSection />

      <TherapistsGallerySection title="Meet the Therapists Behind the Magic" subtitle="Our expert therapists are ready to deliver the perfect session for you. Click any profile to view details and book." />

      <Footer />
    </>
  );
}