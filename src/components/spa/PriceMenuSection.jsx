import React from "react";
import { MessageCircle, ShieldCheck, MapPin, Car, Flame } from "lucide-react";
import { spaInfo } from "@/data/spaInfoData";

const MASSAGE_TIERS = [
  ["30 minutes", "R700"],
  ["1 hour", "R1000"],
  ["90 minutes", "R1500"]
];

const GFE_TIERS = [
  ["GFE · 30 minutes", "R1000"],
  ["GFE · 1 hour", "R1500"]
];

export default function PriceMenuSection() {
  return (
    <section className="bg-gray-950 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-2xl border-2 border-brand-500/60 bg-black p-6 md:p-10 shadow-2xl shadow-brand-500/10">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Massages ❤️</h2>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
              A full body massage ✨ with the pressure you prefer and feel comfortable with 🫶🏾, including high sensual body-to-body slides ❤️‍🔥 and an erotic Lingam massage until climax 💦❤️
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 mb-10">
            {MASSAGE_TIERS.map(([duration, price]) => (
              <div key={duration} className="rounded-xl border border-brand-500/40 bg-gray-900 px-5 py-4 text-center">
                <p className="text-gray-400 text-sm mb-1">{duration}</p>
                <p className="text-brand-500 font-bold text-2xl">{price}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-brand-500/40 bg-gray-900 p-6">
              <h3 className="text-white font-bold text-xl mb-2">FullHouse 💫</h3>
              <p className="flex items-center gap-2 text-gray-400 text-sm mb-5">
                <ShieldCheck className="w-4 h-4 text-brand-500" /> I play safe 🫶🏾, with protection 💯
              </p>
              <div className="space-y-3">
                {GFE_TIERS.map(([label, price]) => (
                  <div key={label} className="flex justify-between items-center border-b border-gray-800 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-300 text-sm">{label}</span>
                    <span className="text-brand-500 font-bold">{price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-brand-500" /> BDSM
                </h3>
                <p className="text-gray-400 text-sm">
                  Domination or submission, <span className="text-brand-500 font-semibold">R2000 per hour</span> ✨
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                <h3 className="text-white font-bold text-xl mb-3">Where to find me</h3>
                <p className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <MapPin className="w-4 h-4 text-brand-500" /> {spaInfo.location}
                </p>
                <p className="flex items-center gap-2 text-gray-400 text-sm">
                  <Car className="w-4 h-4 text-brand-500" /> Call-out services offered, fee based on distance
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-brand-500 text-black font-bold px-8 py-4 rounded hover:bg-brand-400 transition-colors">
              <MessageCircle className="w-5 h-5" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}