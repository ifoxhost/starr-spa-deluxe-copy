import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Instagram, Facebook, Twitter, Clock } from "lucide-react";
import { spaInfo } from "@/data/spaInfoData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* About */}
          <div>
            <h3 className="text-yellow-500 font-bold text-lg tracking-widest uppercase mb-4">The Gentlemen Spa</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Experience exclusive luxury massage therapy tailored for the distinguished gentleman in the heart of Sandton, South Africa.
            </p>
            <div className="flex gap-3">
              <a href={spaInfo.social.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-yellow-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href={spaInfo.social.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-yellow-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href={spaInfo.social.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-yellow-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[["Home","/"],["Our Services","/services"],["Our Therapists","/therapists"],["Escort Services","/escort-services"],["Book Appointment","/contact"],["Contact Us","/contact"],["Sitemap","/sitemap"]].map(([label,to]) => (
                <li key={to}><Link to={to} className="text-gray-400 hover:text-yellow-500 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2"><Clock className="w-4 h-4 text-yellow-500" /> Opening Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between"><span>Monday - Saturday</span><span className="text-yellow-500">9AM - 8PM</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-yellow-500">9AM - 4PM</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${spaInfo.phone}`} className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors">
                  <Phone className="w-4 h-4 text-yellow-500" /> {spaInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${spaInfo.email}`} className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors">
                  <Mail className="w-4 h-4 text-yellow-500" /> {spaInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal notice */}
        <div className="border-t border-gray-800 pt-6 mb-4">
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-400">Legal Notice:</strong> The service offered on this website is an executive, sensual and erotic massage therapy service and prostitution is neither suggested nor implied, anything else than this is by personal choice between two consenting adults. The owners, employees, publishers and agents of The Gentlemen Spa accept no responsibility nor liability whatsoever arising out of any claim or dispute pursuant to 2nd and 3rd party arrangements. All therapists appearing on this site were at least 18 years of age at the time of recruitment.
          </p>
        </div>

        <div className="border-t border-gray-800 pt-4 text-xs text-gray-500 flex flex-wrap justify-between items-center gap-2">
          <span>© {currentYear} The Gentlemen Spa. All rights reserved.</span>
          <Link to="/sitemap" className="hover:text-yellow-500 transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;