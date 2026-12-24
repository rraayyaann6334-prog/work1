"use client";

import { motion } from "framer-motion";
import {
  Plane,
  FileCheck2,
  Palmtree,
  Landmark,
  BookOpenCheck,
  ArrowRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const ALL_SERVICES = [
  {
    icon: Plane,
    title: "Flight Ticket Booking",
    description:
      "Domestic and international flight booking assistance tailored to your preferred schedule and route.",
    actionLabel: "Learn More",
    href: "/services/flight-booking",
  },
  {
    icon: FileCheck2,
    title: "Visa Assistance",
    description:
      "Visa application guidance and documentation assistance for smooth, well-prepared submissions.",
    actionLabel: "Learn More",
    href: "/services/visa-assistance",
  },
  {
    icon: Palmtree,
    title: "Holiday Packages",
    description:
      "Discover domestic and international destinations with itineraries planned around your travel style.",
    actionLabel: "Learn More",
    href: "/services/holiday-packages",
  },
  {
    icon: Landmark,
    title: "Umrah Packages",
    description:
      "Travel arrangements for your spiritual journey with attentive support from planning to return.",
    actionLabel: "Learn More",
    href: "/services/umrah-packages",
  },
  {
    icon: BookOpenCheck,
    title: "Passport Services",
    description:
      "Passport application assistance to help you navigate documentation and appointments clearly.",
    actionLabel: "Learn More",
    href: "/services/passport-services",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services-overview"
      className="relative bg-[#FAF8F3] py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-[680px] text-center mb-12 md:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2.5 font-serif text-[36px] sm:text-[44px] md:text-[48px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#191919]"
          >
            Everything You Need,{" "}
            <span className="italic font-normal text-[#A87520]">
              All in One Place.
            </span>
          </motion.h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#C49A43]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C49A43]" />
            <span className="h-px w-14 bg-[#C49A43]/60" />
          </div>
        </div>

        {/* 5 Premium Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_SERVICES.map((service, idx) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: "easeOut",
                }}
                className={`group flex flex-col justify-between rounded-[22px] border border-[#E9E1D4] bg-white p-7 shadow-[0_8px_28px_rgba(25,25,25,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A43]/70 hover:shadow-[0_18px_40px_rgba(168,117,32,0.09)] ${
                  idx === 3 ? "lg:col-start-1" : ""
                }`}
              >
                <div>
                  <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#E9E1D4] bg-[#FAF8F3] transition-colors duration-300 group-hover:border-[#C49A43]/60 group-hover:bg-[#F3EAD6]/60">
                    <Icon className="h-6 w-6 text-[#A87520] stroke-[1.55]" />
                  </div>
                  <h3 className="font-serif text-[26px] font-semibold leading-tight text-[#191919]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#77716A]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F0EAE0]">
                  <a
                    href={service.href}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#A87520] transition-colors duration-200 group-hover:text-[#191919]"
                  >
                    {service.actionLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
