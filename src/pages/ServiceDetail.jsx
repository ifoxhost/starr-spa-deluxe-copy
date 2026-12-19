import React from "react";
import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { Phone, MessageCircle, Clock, MapPin, CheckCircle } from "lucide-react";
import Navbar from "@/components/spa/Navbar";
import Footer from "@/components/spa/Footer";
import WhatsAppButton from "@/components/spa/WhatsAppButton";
import { services, serviceCategories } from "@/data/serviceData";
import { spaInfo } from "@/data/spaInfoData";
import { SITE_URL, BRAND, KEYWORDS, breadcrumbSchema, faqSchema } from "@/lib/seo";

export default function ServiceDetail() {
  const { slug } = useParams();

  const service = services.find(s => {
    const serviceSlug = s.title.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-').replace(/&/g, '-').replace(/[^\w-]/g, '').replace(/-+/g, '-');
    if (s.title === "Lingam & Tantric Massage" && slug === "lingam-tantric-massage") return true;
    if (s.title === "Hollywood Wax / Body Shave" && (slug === "hollywood-wax-body-shave" || slug === "hollywood-wax---body-shave")) return true;
    return serviceSlug === slug;
  });

  if (!service) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center pt-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Service Not Found</h1>
            <Link to="/services" className="text-brand-500 hover:underline">← Back to Services</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const category = serviceCategories.find(c => c.id === service.category);

  const faqs = [
    { q: `What are the benefits of ${service.title}?`, a: `${service.title} offers numerous benefits including stress reduction, improved circulation, pain relief, and overall wellness.` },
    { q: `How long does a ${service.title} session last?`, a: `We offer sessions in 30, 60, 90 and 120 minute durations to suit your needs.` },
    { q: "What should I expect during my first visit?", a: "When you arrive, you'll be greeted by our staff and asked to fill out a brief health questionnaire. Your therapist will discuss your needs before beginning." },
    { q: "Do you offer call-out services?", a: "Yes, we offer call-out services to your hotel or home. A call-out fee applies based on distance." },
    { q: "What are your operating hours?", a: "Monday–Friday 9AM–9PM, Saturday 10AM–8PM, Sunday 10AM–6PM." },
  ];

  return (
    <>
      <Helmet>
        <title>{`${service.title} in Sandton from ${service.price} | Starr Spa`}</title>
        <meta name="description" content={service.seoDescription || service.description} />
        <meta name="keywords" content={`${service.title}, ${service.title} Sandton, ${service.title} price, ${category ? category.name + "," : ""} ${KEYWORDS.services}`} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/services/${slug}`} />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:title" content={`${service.title} in Sandton | Starr Spa`} />
        <meta property="og:description" content={service.seoDescription || service.description} />
        <meta property="og:image" content={service.image} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`${SITE_URL}/services/${slug}`} />
        <meta name="twitter:title" content={`${service.title} in Sandton | Starr Spa`} />
        <meta name="twitter:image" content={service.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          serviceType: service.title,
          description: service.seoDescription || service.description,
          image: service.image,
          url: `${SITE_URL}/services/${slug}`,
          areaServed: "Sandton, Johannesburg, South Africa",
          provider: {
            "@type": "HealthAndBeautyBusiness",
            name: "Starr Spa",
            telephone: "+27736181115",
            email: "info@starr-spa.co.za",
            url: "https://starr-spa.co.za",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Sandton",
              addressRegion: "Gauteng",
              addressCountry: "ZA"
            }
          },
          offers: {
            "@type": "Offer",
            price: (service.price || "").replace("R", ""),
            priceCurrency: "ZAR",
            availability: "https://schema.org/InStock"
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema(faqs))}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${slug}` }
        ]))}</script>
      </Helmet>
      <Navbar />
      <WhatsAppButton />

      <div className="pt-16 bg-black min-h-screen">
        {/* Hero */}
        <div className="relative">
          <img src={service.image} alt={service.title} className="w-full h-72 md:h-96 object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end">
            <div className="max-w-7xl mx-auto px-4 pb-10 w-full">
              {category && <span className="text-brand-500 text-xs uppercase tracking-widest">{category.name}</span>}
              <h1 className="text-3xl md:text-5xl font-bold text-white mt-2">{service.title}</h1>
              <div className="flex gap-4 mt-3">
                <span className="text-brand-500 font-bold text-xl">{service.price}</span>
                <span className="text-gray-400 flex items-center gap-1"><Clock className="w-4 h-4" />{service.duration}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">About This Service</h2>
              <p className="text-gray-400 leading-relaxed mb-4">{service.description}</p>
              <p className="text-gray-400 leading-relaxed">
                Experience the ultimate in luxury and sensual relaxation with our premium {service.title}. Our highly trained therapists use only the finest oils and techniques to ensure you receive a truly transformative experience.
              </p>
            </div>

            {/* Pricing */}
            {service.priceOptions && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Duration & Pricing</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.priceOptions.map((opt, i) => (
                    <div key={i} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex justify-between items-center">
                      <span className="text-gray-300">{opt.duration}</span>
                      <span className="text-brand-500 font-bold">{opt.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Benefits</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {["Stress Relief", "Improved Circulation", "Deep Relaxation"].map((b, i) => (
                  <div key={i} className="bg-gray-900 rounded-lg p-4">
                    <CheckCircle className="w-6 h-6 text-brand-500 mb-2" />
                    <p className="text-white font-medium text-sm">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-gray-900 rounded-lg p-5 border border-gray-800">
                    <h3 className="text-white font-medium mb-2">{faq.q}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Book CTA */}
            <div className="bg-gray-900 rounded-lg p-6 border border-brand-500/30 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-4">Book This Service</h3>
              <p className="text-gray-400 text-sm mb-6">Contact us to book your session. Full therapist profiles shared privately.</p>
              <div className="space-y-3">
                <a href={`https://wa.me/${spaInfo.phoneRaw}`} target="_blank" rel="noreferrer"
                  className="w-full bg-brand-500 text-black font-bold py-3 rounded flex items-center justify-center gap-2 hover:bg-brand-400 transition-colors">
                  <MessageCircle className="w-5 h-5" /> Book via WhatsApp
                </a>
                <a href={`tel:${spaInfo.phone}`}
                  className="w-full border border-gray-600 text-white py-3 rounded flex items-center justify-center gap-2 hover:border-brand-500 hover:text-brand-500 transition-colors">
                  <Phone className="w-5 h-5" /> {spaInfo.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-500" /> Location & Hours</h3>
              <p className="text-gray-400 text-sm mb-3">{spaInfo.location}</p>
              <p className="text-gray-500 text-xs mb-4">{spaInfo.note}</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-400"><span>Mon–Fri</span><span className="text-brand-500">9AM–9PM</span></div>
                <div className="flex justify-between text-gray-400"><span>Saturday</span><span className="text-brand-500">10AM–8PM</span></div>
                <div className="flex justify-between text-gray-400"><span>Sunday</span><span className="text-brand-500">10AM–6PM</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}