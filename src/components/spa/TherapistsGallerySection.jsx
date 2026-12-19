import React from "react";
import { Link } from "react-router-dom";
import TherapistCard from "@/components/spa/TherapistCard";
import { therapists } from "@/data/therapistData";

export default function TherapistsGallerySection({ title = "Meet Our Therapists", subtitle = "Skilled, professional & dedicated to your ultimate relaxation. Click any profile to learn more." }) {
  return (
    <section className="bg-gray-950 py-20 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-yellow-500 text-xs uppercase tracking-widest mb-3">Our Team</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-10">
          {therapists.map(t => (
            <TherapistCard key={t.id} therapist={t} />
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/therapists"
            className="border border-yellow-500 text-yellow-500 font-semibold px-8 py-3 rounded hover:bg-yellow-500 hover:text-black transition-colors inline-block"
          >
            View All Therapists
          </Link>
        </div>
      </div>
    </section>
  );
}