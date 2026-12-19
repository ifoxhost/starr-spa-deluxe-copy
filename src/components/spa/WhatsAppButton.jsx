import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { spaInfo } from "@/data/spaInfoData";

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`tel:${spaInfo.phone}`}
        className="bg-brand-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-brand-500 transition-colors"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </a>
      <a
        href={`https://wa.me/${spaInfo.phoneRaw}`}
        target="_blank"
        rel="noreferrer"
        className="bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-400 transition-colors"
        aria-label="WhatsApp us"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};

export default WhatsAppButton;