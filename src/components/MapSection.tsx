"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";

const MAP_QUERY = encodeURIComponent(
  "AMAR TOURS & TRAVELS, Opp. HP Petrol Station, Poonoor, Unnikulam P.O, Calicut, Kerala, India"
);

export default function MapSection() {
  return (
    <section className="relative bg-[#FAF8F3] py-16 md:py-20 border-t border-[#E9E1D4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
              Visit Our Office
            </span>
            <h2 className="mt-1.5 font-serif text-[32px] sm:text-[38px] font-semibold leading-tight text-[#191919]">
              Find Us in Poonoor, Calicut
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[#77716A]">
              <MapPin className="h-4 w-4 text-[#A87520] shrink-0" />
              Opp. HP Petrol Station, Poonoor, Unnikulam P.O, Calicut, Kerala,
              India.
            </p>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#C49A43]/70 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#191919] transition-colors hover:border-[#A87520] hover:text-[#A87520] whitespace-nowrap"
          >
            Get Directions
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-white shadow-[0_12px_32px_rgba(25,25,25,0.05)]"
        >
          <iframe
            title="AMAR Tours & Travels Office Location"
            src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            className="h-[340px] sm:h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
