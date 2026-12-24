"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { Search, MapPin, X, ArrowRight, CheckCircle2 } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const CATEGORIES = [
  "All Packages",
  "International Holidays",
  "Domestic Holidays",
  "Family Holidays",
  "Honeymoon Packages",
  "Group Tours",
  "Customised Holidays",
];

interface HolidayPkg {
  name: string;
  image: string;
  categories: string[];
  overview: string;
  highlights: string[];
}

const PACKAGES: HolidayPkg[] = [
  {
    name: "Dubai",
    image: "/images/dest-dubai.jpg",
    categories: ["International Holidays", "Family Holidays", "Group Tours", "Customised Holidays"],
    overview:
      "Experience modern skyline architecture, waterfront promenades and desert horizons tailored to your preferred pace.",
    highlights: ["Customised stay options", "City sightseeing guidance", "Airport transfer coordination"],
  },
  {
    name: "Maldives",
    image: "/images/dest-maldives.jpg",
    categories: ["International Holidays", "Honeymoon Packages", "Customised Holidays"],
    overview:
      "Unwind beside crystal-clear turquoise lagoons and serene island retreats ideal for restful escapes.",
    highlights: ["Island resort selection", "Transfer arrangements", "Tailored meal plans on request"],
  },
  {
    name: "Switzerland",
    image: "/images/dest-switzerland.jpg",
    categories: ["International Holidays", "Honeymoon Packages", "Family Holidays", "Customised Holidays"],
    overview:
      "Snow-capped alpine peaks, serene lakes and scenic European rail journeys curated for memorable holidays.",
    highlights: ["Scenic itinerary planning", "Accommodation assistance", "Visa documentation guidance"],
  },
  {
    name: "Turkey",
    image: "/images/dest-turkey.jpg",
    categories: ["International Holidays", "Family Holidays", "Group Tours"],
    overview:
      "Discover rich heritage, historic mosques, vibrant bazaars and timeless coastal landscapes.",
    highlights: ["Multi-city route planning", "Guided tour options", "Visa assistance available"],
  },
  {
    name: "Singapore",
    image: "/images/dest-singapore.jpg",
    categories: ["International Holidays", "Family Holidays", "Group Tours"],
    overview:
      "Contemporary city landmarks, lush gardens and effortless family-friendly experiences.",
    highlights: ["Family-focused itineraries", "Attraction ticket guidance", "Airport transfer support"],
  },
  {
    name: "Bali",
    image: "/images/dest-bali.jpg",
    categories: ["International Holidays", "Honeymoon Packages", "Customised Holidays"],
    overview:
      "Emerald rice terraces, tranquil cultural retreats and warm tropical hospitality.",
    highlights: ["Boutique stay options", "Private day-tour planning", "Customised duration"],
  },
  {
    name: "Thailand",
    image: "/images/dest-maldives.jpg",
    categories: ["International Holidays", "Family Holidays", "Group Tours"],
    overview:
      "Vibrant city culture paired with calm coastal beaches for balanced international holidays.",
    highlights: ["Flexible itinerary pacing", "Coastal & city combinations", "Visa guidance"],
  },
  {
    name: "Europe",
    image: "/images/dest-switzerland.jpg",
    categories: ["International Holidays", "Group Tours", "Customised Holidays"],
    overview:
      "Multi-country European journeys thoughtfully arranged across classic cultural capitals.",
    highlights: ["Multi-city routing", "Rail & flight coordination", "Schengen documentation guidance"],
  },
];

const HOLIDAY_FAQS = [
  {
    question: "Can holiday packages be customised for my dates?",
    answer:
      "Yes. All itineraries can be tailored around your travel dates, preferred accommodation category, duration and group size.",
  },
  {
    question: "Why aren't fixed prices shown on packages?",
    answer:
      "Package costs depend on travel season, flight fares, hotel availability and chosen inclusions. Contact us for a tailored quote with confirmed pricing.",
  },
];

export default function HolidaysPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Packages");
  const [query, setQuery] = useState("");
  const [activePkg, setActivePkg] = useState<HolidayPkg | null>(null);

  const filtered = PACKAGES.filter((pkg) => {
    const matchesCategory =
      selectedCategory === "All Packages" ||
      pkg.categories.includes(selectedCategory);
    const matchesQuery =
      !query.trim() ||
      pkg.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow="Holiday Packages"
          title="Discover Extraordinary"
          accentWord="Destinations."
          subtitle="Thoughtfully curated domestic and international holiday experiences tailored around your comfort, pace and preferences."
          image="/images/dest-maldives.jpg"
          imageAlt="Maldives turquoise lagoon and overwater villas"
          breadcrumbLabel="Holiday Packages"
        />

        <section className="bg-white py-16 md:py-22">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            {/* Search & Filters */}
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-[12.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#191919] text-white"
                        : "border border-[#E9E1D4] bg-[#FAF8F2] text-[#4A443D] hover:border-[#C49A43] hover:text-[#A87520]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77716A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search destination..."
                  className="w-full rounded-full border border-[#E9E1D4] bg-[#FAF8F2] py-2.5 pl-10 pr-4 text-[13.5px] outline-none focus:border-[#C49A43] focus:bg-white"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 mb-16">
              {filtered.map((pkg) => (
                <article
                  key={pkg.name}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-white shadow-[0_8px_28px_rgba(25,25,25,0.05)]"
                >
                  <div className="relative aspect-[4/2.9] overflow-hidden bg-[#FAF8F2]">
                    <Image
                      src={pkg.image}
                      alt={pkg.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#191919]">
                      <MapPin className="h-3 w-3 text-[#A87520]" />
                      {pkg.name}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-[25px] font-semibold text-[#191919]">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#77716A]">
                        {pkg.overview}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-[#F0EAE0]">
                      <button
                        type="button"
                        onClick={() => setActivePkg(pkg)}
                        className="btn-gold flex-1 rounded-full px-3.5 py-2 text-[12px] font-semibold cursor-pointer"
                      >
                        View Details
                      </button>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          `Hello AMAR Tours & Travels, I am interested in the ${pkg.name} holiday package.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#C49A43]/60 px-3.5 py-2 text-[12px] font-semibold text-[#191919] hover:border-[#A87520] hover:bg-[#FAF8F2]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-[#D8C7A8] bg-[#FAF8F2] p-12 text-center">
                  <p className="font-serif text-[24px] font-semibold text-[#191919]">
                    No matching packages found
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#77716A]">
                    Try another search term or contact us for a customised itinerary.
                  </p>
                </div>
              )}
            </div>

            <ServiceEnquiryForm
              serviceName="Holiday Packages"
              heading="Customise Your Holiday"
              description="Tell us where you would like to travel and we will prepare a personalised itinerary."
              extraFields={[
                {
                  name: "destination",
                  label: "Preferred Destination",
                  type: "text",
                  placeholder: "e.g. Dubai, Maldives, Europe",
                },
                {
                  name: "travelDate",
                  label: "Preferred Travel Date",
                  type: "date",
                },
                {
                  name: "travellers",
                  label: "Number of Travellers",
                  type: "number",
                  placeholder: "2",
                },
              ]}
            />
          </div>
        </section>

        <ServiceFAQ items={HOLIDAY_FAQS} />
      </main>
      <Footer />

      {/* Package Detail Modal */}
      <AnimatePresence>
        {activePkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setActivePkg(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-[26px] border border-[#E9E1D4] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePkg(null)}
                aria-label="Close package details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#191919] shadow hover:bg-white cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="relative aspect-[16/8.5] w-full">
                <Image
                  src={activePkg.image}
                  alt={activePkg.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A87520]">
                  Package Overview
                </span>
                <h3 className="mt-1 font-serif text-[34px] font-semibold text-[#191919]">
                  {activePkg.name}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#77716A]">
                  {activePkg.overview}
                </p>

                <div className="mt-6 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#191919] mb-3">
                    Planning Highlights
                  </p>
                  <ul className="space-y-2">
                    {activePkg.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-[13.5px] text-[#4A443D]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A87520]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[12.5px] text-[#77716A]">
                    Duration, day-by-day itinerary, inclusions, exclusions and
                    confirmed pricing are shared upon enquiry based on your
                    preferred travel dates.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hello AMAR Tours & Travels, please share the itinerary and details for the ${activePkg.name} holiday package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold"
                  >
                    Enquire on WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePkg(null)}
                    className="rounded-full border border-[#E9E1D4] px-6 py-3 text-[13px] font-semibold text-[#191919] hover:border-[#C49A43] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
