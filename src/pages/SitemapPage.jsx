import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import { services } from "@/data/serviceData";

export default function SitemapPage() {
  return (
    <>
      <Helmet><title>Sitemap | The Gentlemen Spa</title></Helmet>
      <Navbar />
      <div className="pt-16 bg-black min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold text-white mb-10">Sitemap</h1>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-yellow-500 font-semibold mb-4 uppercase text-sm tracking-wider">Main Pages</h2>
              <ul className="space-y-2">
                {[["Home","/"],["Services","/services"],["Therapists","/therapists"],["Escort Services","/escort-services"],["Contact","/contact"]].map(([l,t]) => (
                  <li key={t}><Link to={t} className="text-gray-400 hover:text-yellow-500 transition-colors text-sm">{l}</Link></li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-yellow-500 font-semibold mb-4 uppercase text-sm tracking-wider">Our Services</h2>
              <ul className="grid grid-cols-2 gap-2">
                {services.map(s => {
                  const slug = s.title.toLowerCase().replace(/\s+/g,'-').replace(/\//g,'-').replace(/&/g,'-').replace(/[^\w-]/g,'').replace(/-+/g,'-');
                  return (
                    <li key={s.id}><Link to={`/services/${slug}`} className="text-gray-400 hover:text-yellow-500 transition-colors text-sm">{s.title}</Link></li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}