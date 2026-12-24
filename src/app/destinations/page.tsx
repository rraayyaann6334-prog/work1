"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import { DESTINATIONS, REGIONS, type DestinationRegion } from "@/data/destinations";
import { Search, MapPin, ArrowRight } from "lucide-react";

export default function DestinationsPage() {
  const [region, setRegion] = useState<"All" | DestinationRegion>("All");
  const [query, setQuery] = useState("");

  const filtered = DESTINATIONS.filter((dest) => {
    const matchesRegion = region === "All" || dest.region === region;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      dest.region.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow="International Destination Explorer"
          title="Explore Our"
          accentWord="World."
          subtitle="Discover curated destinations across the Middle East, Asia, Europe, Africa, the Americas and Oceania with AMAR Tours & Travels."
          image="/images/hero-dubai.jpg"
          imageAlt="Dubai skyline at sunset representing international destinations"
          breadcrumbLabel="Destinations"
        />

        <section className="py-16 md:py-22 bg-white">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            {/* Filters & Search */}
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`rounded-full px-4 py-2 text-[12.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                      region === r
                        ? "bg-[#064B38] text-white"
                        : "border border-[#E9E1D4] bg-[#FAF8F2] text-[#4A443D] hover:border-[#C49A43] hover:text-[#A87520]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77716A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search country or city..."
                  className="w-full rounded-full border border-[#E9E1D4] bg-[#FAF8F2] py-2.5 pl-10 pr-4 text-[13.5px] outline-none focus:border-[#064B38] focus:bg-white"
                />
              </div>
            </div>

            <p className="mb-6 text-[13px] font-medium text-[#77716A]">
              Showing <span className="font-semibold text-[#191919]">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "destination" : "destinations"}
            </p>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((dest, idx) => (
                <motion.div
                  key={dest.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-white shadow-[0_8px_24px_rgba(25,25,25,0.04)] transition-all hover:border-[#C49A43]/65 hover:shadow-[0_16px_36px_rgba(25,25,25,0.08)]"
                >
                  <div className="relative aspect-[4/2.8] overflow-hidden bg-[#FAF8F2]">
                    <Image
                      src={dest.image}
                      alt={`${dest.name}, ${dest.country}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-[#064B38]">
                      {dest.region}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="font-serif text-[26px] font-semibold leading-tight text-[#191919]">
                        {dest.name}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-[#A87520]">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {dest.country}
                      </p>
                      <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#77716A] line-clamp-2">
                        {dest.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F0EAE0]">
                      <Link
                        href={`/destinations/${dest.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#064B38] transition-colors group-hover:text-[#A87520]"
                      >
                        Explore Destination
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
