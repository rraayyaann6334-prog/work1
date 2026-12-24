"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

type Category =
  | "All Packages"
  | "Domestic"
  | "International"
  | "Honeymoon"
  | "Family";

const CATEGORIES: Category[] = [
  "All Packages",
  "Domestic",
  "International",
  "Honeymoon",
  "Family",
];

const PACKAGES = [
  {
    name: "Dubai",
    description:
      "Iconic skyline views, desert horizons and refined city experiences tailored to your itinerary.",
    image: "/images/dest-dubai.jpg",
    categories: ["International", "Family"] as Category[],
  },
  {
    name: "Maldives",
    description:
      "Serene turquoise lagoons and peaceful island stays ideal for restful getaways.",
    image: "/images/dest-maldives.jpg",
    categories: ["International", "Honeymoon"] as Category[],
  },
  {
    name: "Switzerland",
    description:
      "Snow-capped alpine landscapes, scenic lakes and classic European charm.",
    image: "/images/dest-switzerland.jpg",
    categories: ["International", "Honeymoon", "Family"] as Category[],
  },
  {
    name: "Turkey",
    description:
      "Rich architectural heritage, vibrant bazaars and timeless coastal beauty.",
    image: "/images/dest-turkey.jpg",
    categories: ["International", "Family"] as Category[],
  },
  {
    name: "Singapore",
    description:
      "Contemporary city landmarks, lush gardens and effortless family-friendly attractions.",
    image: "/images/dest-singapore.jpg",
    categories: ["International", "Family"] as Category[],
  },
  {
    name: "Bali",
    description:
      "Emerald rice terraces, tranquil retreats and warm island hospitality.",
    image: "/images/dest-bali.jpg",
    categories: ["International", "Honeymoon"] as Category[],
  },
  {
    name: "France",
    description:
      "Timeless Parisian charm, the Eiffel Tower at sunset, Louvre Museum and the French Riviera.",
    image: "/images/dest-france.jpg",
    categories: ["International", "Honeymoon"] as Category[],
  },
  {
    name: "Qatar",
    description:
      "Doha's illuminated skyline, Museum of Islamic Art, Souq Waqif and The Pearl-Qatar.",
    image: "/images/dest-qatar.jpg",
    categories: ["International", "Family"] as Category[],
  },
  {
    name: "Malaysia",
    description:
      "Petronas Twin Towers, Batu Caves, Langkawi beaches and Penang's vibrant heritage.",
    image: "/images/dest-malaysia.jpg",
    categories: ["International", "Family"] as Category[],
  },
];

export default function PackagesSection() {
  const [selected, setSelected] = useState<Category>("All Packages");

  const filtered =
    selected === "All Packages"
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.categories.includes(selected));

  return (
    <section
      id="packages"
      className="relative bg-white py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-[680px] text-center mb-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            Curated Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2.5 font-serif text-[36px] sm:text-[44px] md:text-[48px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#191919]"
          >
            Find Your Next{" "}
            <span className="italic font-normal text-[#A87520]">Escape.</span>
          </motion.h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mb-11 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => {
            const isActive = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#191919] text-white shadow-[0_8px_20px_rgba(25,25,25,0.14)]"
                    : "border border-[#E9E1D4] bg-[#FAF8F3] text-[#4A443D] hover:border-[#C49A43] hover:text-[#A87520]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Package Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((pkg) => {
                const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello AMAR Tours & Travels, I would like to enquire about the ${pkg.name} holiday package.`
                )}`;
                return (
                  <motion.article
                    key={pkg.name}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-white shadow-[0_10px_30px_rgba(25,25,25,0.05)] transition-all duration-300 hover:border-[#C49A43]/65 hover:shadow-[0_18px_42px_rgba(25,25,25,0.09)]"
                  >
                    <div className="relative aspect-[4/2.8] overflow-hidden bg-[#FAF8F3]">
                      <Image
                        src={pkg.image}
                        alt={`${pkg.name} holiday package`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold tracking-wide text-[#191919]">
                        <MapPin className="h-3 w-3 text-[#A87520]" />
                        {pkg.name}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-serif text-[28px] font-semibold leading-tight text-[#191919]">
                          {pkg.name}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[1.65] text-[#77716A]">
                          {pkg.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#F0EAE0]">
                        <a
                          href={`/destinations/${pkg.name.toLowerCase()}`}
                          className="btn-gold inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-semibold whitespace-nowrap"
                        >
                          View Package
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C49A43]/60 bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#191919] whitespace-nowrap transition-colors hover:border-[#A87520] hover:bg-[#FAF8F3] hover:text-[#A87520]"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            ) : (
              <motion.div
                key="empty-domestic"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="col-span-full rounded-[24px] border border-dashed border-[#D8C7A8] bg-[#FAF8F3] px-6 py-14 text-center"
              >
                <p className="font-serif text-[26px] font-semibold text-[#191919]">
                  Domestic Packages Coming Soon
                </p>
                <p className="mx-auto mt-2 max-w-[460px] text-[14px] text-[#77716A]">
                  Contact our team directly on WhatsApp to request a customised
                  domestic holiday itinerary.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20AMAR%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20Domestic%20holiday%20packages.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold"
                >
                  Enquire on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
