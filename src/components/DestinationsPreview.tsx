"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plane,
} from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const DESTINATIONS = [
  {
    name: "Dubai",
    tagline: "Luxury City & Desert",
    image: "/images/dest-dubai.jpg",
    alt: "Dubai skyline with Burj Khalifa at sunset over calm water",
  },
  {
    name: "Maldives",
    tagline: "Overwater Island Escapes",
    image: "/images/dest-maldives.jpg",
    alt: "Maldives turquoise lagoon with overwater wooden villas",
  },
  {
    name: "Turkey",
    tagline: "Heritage & Golden Horizons",
    image: "/images/dest-turkey.jpg",
    alt: "Historic Ottoman mosque in Istanbul at golden hour",
  },
  {
    name: "Singapore",
    tagline: "Modern Skyline & Culture",
    image: "/images/dest-singapore.jpg",
    alt: "Singapore Merlion and Marina Bay Sands at sunset",
  },
  {
    name: "Switzerland",
    tagline: "Alpine Peaks & Scenic Rail",
    image: "/images/dest-switzerland.jpg",
    alt: "Snow-capped Swiss Alps peaks with Swiss flag in meadow",
  },
];

export default function DestinationsPreview() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.max(280, el.clientWidth * 0.6);
    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8F3]/75 to-[#FAF8F3] pt-10 pb-20 md:pt-12 md:pb-24"
    >
      {/* Subtle marble curve divider at top */}
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56px] w-full"
        aria-hidden="true"
      >
        <path
          d="M0 10C360 70 1080 70 1440 10"
          stroke="#C49A43"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Heading Row */}
        <div className="relative flex flex-col items-center text-center mb-10 md:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            Popular Destinations
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2 font-serif text-[36px] sm:text-[44px] md:text-[50px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#191919]"
          >
            Explore Our Holiday Packages
          </motion.h2>

          {/* Fine gold divider with minimal plane icon */}
          <div className="mt-3.5 flex items-center justify-center gap-3">
            <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C49A43]/70" />
            <Plane className="h-4 w-4 text-[#A87520] rotate-45 stroke-[1.6]" />
            <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C49A43]/70" />
          </div>

          {/* Right-aligned CTA pill on desktop */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20AMAR%20Tours%20%26%20Travels%2C%20please%20share%20your%20holiday%20package%20details.`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 inline-flex items-center gap-2 rounded-full border border-[#C49A43]/60 bg-white px-5 py-2.5 text-[13px] font-medium text-[#191919] transition-all duration-200 hover:border-[#A87520] hover:bg-[#FAF8F3] hover:text-[#A87520]"
          >
            View All Destinations
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Carousel Area with Prev/Next Buttons */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scroll("prev")}
            aria-label="Previous destinations"
            className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-[#E9E1D4] bg-white text-[#191919] shadow-[0_8px_24px_rgba(25,25,25,0.08)] transition-all duration-200 hover:border-[#C49A43] hover:text-[#A87520] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Cards Track */}
          <div
            ref={scrollRef}
            className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible"
          >
            {DESTINATIONS.map((dest, idx) => (
              <motion.a
                key={dest.name}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello AMAR Tours & Travels, I am interested in the ${dest.name} holiday package.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="group relative snap-start shrink-0 w-[260px] sm:w-[270px] lg:w-auto overflow-hidden rounded-[20px] border border-[#E9E1D4] bg-white shadow-[0_10px_28px_rgba(25,25,25,0.06)] aspect-[4/3.1]"
              >
                <Image
                  src={dest.image}
                  alt={dest.alt}
                  fill
                  sizes="(max-width: 1024px) 270px, 20vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Elegant dark bottom gradient overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/80"
                  aria-hidden="true"
                />

                {/* Card Content */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                  <h3 className="font-serif text-[26px] font-semibold leading-none tracking-tight text-white">
                    {dest.name}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#F5EFE4]">
                    <MapPin className="h-3.5 w-3.5 text-[#E5C16E] shrink-0" />
                    <span className="truncate">{dest.tagline}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scroll("next")}
            aria-label="Next destinations"
            className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-[#E9E1D4] bg-white text-[#191919] shadow-[0_8px_24px_rgba(25,25,25,0.08)] transition-all duration-200 hover:border-[#C49A43] hover:text-[#A87520] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
