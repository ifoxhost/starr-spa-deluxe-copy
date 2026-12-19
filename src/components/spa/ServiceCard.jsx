import React from "react";
import { Link } from "react-router-dom";
import { Clock, Star } from "lucide-react";

const ServiceCard = ({ title, description, price, duration, image, priceOptions, className = "", style }) => {
  let slug = title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/\//g, '-')
    .replace(/&/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-');

  if (title === "Lingam & Tantric Massage") slug = "lingam-tantric-massage";

  return (
    <div className={`bg-gray-900 rounded-lg overflow-hidden group hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-300 ${className}`} style={style}>
      <div className="relative h-52 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">{price}</span>
          <span className="bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            <Clock className="w-3 h-3" />{duration}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-semibold text-lg leading-tight">{title}</h3>
          <Star className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-1" />
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{description}</p>
        {priceOptions && (
          <div className="flex flex-wrap gap-1 mb-4">
            {priceOptions.map((opt, i) => (
              <span key={i} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">{opt.duration}: {opt.price}</span>
            ))}
          </div>
        )}
        <Link to={`/services/${slug}`}
          className="block text-center bg-yellow-500 text-black font-semibold py-2 rounded hover:bg-yellow-400 transition-colors text-sm">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;