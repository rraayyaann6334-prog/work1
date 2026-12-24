"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plane,
  FileCheck2,
  Palmtree,
  Landmark,
  BookOpenCheck,
} from "lucide-react";

const SERVICES = [
  { id: "flight", label: "Book Flight", icon: Plane, href: "/services/flight-booking" },
  { id: "visa", label: "Apply Visa", icon: FileCheck2, href: "/services/visa-assistance" },
  { id: "holiday", label: "Holiday Packages", icon: Palmtree, href: "/services/holiday-packages" },
  { id: "umrah", label: "Umrah Packages", icon: Landmark, href: "/services/umrah-packages" },
  { id: "passport", label: "Passport Service", icon: BookOpenCheck, href: "/services/passport-services" },
];

export default function ServiceBar() {
  const [activeService, setActiveService] = useState("flight");

  return (
    <section
      id="services"
      className="relative z-20 mx-auto -mt-14 sm:-mt-16 max-w-[1160px] px-4 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="rounded-[28px] sm:rounded-full border border-[#E9E1D4] bg-white/95 backdrop-blur-md shadow-[0_18px_48px_rgba(25,25,25,0.08)]"
      >
        <div className="no-scrollbar flex items-stretch overflow-x-auto sm:overflow-visible sm:grid sm:grid-cols-5 px-2 sm:px-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeService === service.id;

            return (
              <Link
                key={service.id}
                href={service.href}
                onClick={() => setActiveService(service.id)}
                className="group relative flex min-w-[140px] sm:min-w-0 flex-1 flex-col items-center justify-center gap-2 py-5 sm:py-6 px-3 transition-colors duration-200 cursor-pointer"
              >
                {/* Vertical divider between items */}
                {index > 0 && (
                  <span
                    className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-9 w-px bg-[#E9E1D4]"
                    aria-hidden="true"
                  />
                )}

                <Icon
                  className={`h-7 w-7 stroke-[1.5] transition-colors duration-200 ${
                    isActive
                      ? "text-[#A87520]"
                      : "text-[#B58934] group-hover:text-[#A87520]"
                  }`}
                />
                <span
                  className={`text-[13px] sm:text-[13.5px] font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-[#191919]"
                      : "text-[#2E2924] group-hover:text-[#A87520]"
                  }`}
                >
                  {service.label}
                </span>

                {/* Active gold indicator bar */}
                {isActive && (
                  <motion.span
                    layoutId="activeServiceIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-16 sm:w-20 rounded-full bg-gradient-to-r from-[#C49A43] to-[#A87520]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
