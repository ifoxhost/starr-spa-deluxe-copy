import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import ServiceCard from "@/components/spa/ServiceCard";
import TherapistsGallerySection from "@/components/spa/TherapistsGallerySection";
import { services, serviceCategories } from "@/data/serviceData";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all" ? services : services.filter(s => s.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Our Services | The Gentlemen Spa</title>
        <meta name="description" content="Browse all premium massage and spa services at The Gentlemen Spa, Sandton." />
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img src="https://thegentlemenspa.co.za/lovable-uploads/a14e67d6-67b5-45cf-b014-893730bc5be1.png"
            alt="Our Premium Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 flex items-center justify-center">
            <div className="text-center px-4">
              <p className="text-yellow-500 text-sm uppercase tracking-widest mb-3">What We Offer</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Premium Services</h1>
              <p className="text-gray-300 text-lg">Tailored luxury experiences for the distinguished gentleman.</p>
            </div>
          </div>
        </div>

        {/* Category filter */}
        <div className="sticky top-16 z-30 bg-black border-b border-gray-800 px-4 py-3">
          <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${activeCategory === "all" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
              All Services
            </button>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${activeCategory === cat.id ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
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

      <TherapistsGallerySection title="Meet the Therapists Behind the Magic" subtitle="Our expert therapists are ready to deliver the perfect session for you. Click any profile to view details and book." />

      <Footer />
    </>
  );
}