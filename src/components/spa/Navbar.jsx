import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { spaInfo } from "@/data/spaInfoData";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const links = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Therapists", to: "/therapists" },
    { label: "Escort Services", to: "/escort-services" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/95 shadow-lg" : "bg-black/80"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-yellow-500 font-bold text-xl tracking-widest uppercase">
            The Gentlemen Spa
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-medium transition-colors ${location.pathname === l.to ? "text-yellow-500" : "text-gray-300 hover:text-yellow-400"}`}>
                {l.label}
              </Link>
            ))}
            <a href={`tel:${spaInfo.phone}`}
              className="bg-yellow-500 text-black px-4 py-2 rounded font-semibold text-sm hover:bg-yellow-400 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" /> {spaInfo.phone}
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-gray-800 px-4 py-4 space-y-3">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`block text-sm font-medium py-2 ${location.pathname === l.to ? "text-yellow-500" : "text-gray-300"}`}>
              {l.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            <a href={`tel:${spaInfo.phone}`} className="flex items-center gap-1 text-yellow-500 text-sm">
              <Phone className="w-4 h-4" /> Call
            </a>
            <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
              className="flex items-center gap-1 text-green-400 text-sm">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;