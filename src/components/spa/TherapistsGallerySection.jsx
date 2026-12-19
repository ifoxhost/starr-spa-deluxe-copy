import React from "react";
import { Link } from "react-router-dom";
import TherapistCard from "@/components/spa/TherapistCard";
import { therapists } from "@/data/therapistData";

export default function TherapistsGallerySection({ title = "Meet Our Therapists", subtitle = "Skilled, professional & dedicated to your ultimate relaxation. Click any profile to learn more." }) {
  return (
    <section className="bg-gray-950 py-20 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-brand-500 text-xs uppercase tracking-widest mb-3">Our Team</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">{subtitle}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {therapists.map(t => (
            <div key={t.id} className="w-[calc(50%-0.5rem)] sm:w-[220px] lg:w-[240px]">
              <TherapistCard therapist={t} />
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/therapists"
            className="border border-brand-500 text-brand-500 font-semibold px-8 py-3 rounded hover:bg-brand-500 hover:text-black transition-colors inline-block"
          >
            View All Therapists
          </Link>
        </div>
      </div>
    </section>
  );
}