import React from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

const TherapistCard = ({ therapist }) => {
  const slug = therapist.name.toLowerCase();
  return (
    <div className="relative group rounded-xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-yellow-500/40 transition-colors">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={therapist.image}
          alt={`${therapist.name} – massage therapist Sandton`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-white font-bold text-base leading-tight">{therapist.name}</p>
          {therapist.badge && (
            <span className="text-xs bg-pink-600 text-white font-semibold px-2 py-0.5 rounded-full">{therapist.badge}</span>
          )}
        </div>
        <p className="text-yellow-500 text-xs mb-3">{therapist.specialty}</p>
        <Link
          to={`/therapists/${slug}`}
          className="flex items-center gap-1.5 text-xs bg-yellow-500 text-black font-bold px-3 py-1.5 rounded hover:bg-yellow-400 transition-colors w-fit"
        >
          <Eye className="w-3 h-3" /> View Profile
        </Link>
      </div>
    </div>
  );
};

export default TherapistCard;