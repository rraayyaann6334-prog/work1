"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  Layers,
  CalendarCheck,
  HeartHandshake,
} from "lucide-react";

const FEATURES = [
  {
    icon: Headphones,
    title: "Personalised Assistance",
    description:
      "Attentive support shaped around your travel dates, preferences and requirements.",
  },
  {
    icon: Layers,
    title: "Complete Travel Solutions",
    description:
      "Flights, visas, holiday packages, Umrah arrangements and passport assistance under one roof.",
  },
  {
    icon: CalendarCheck,
    title: "Convenient Booking Support",
    description:
      "Clear communication and straightforward coordination to keep planning simple.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    description:
      "Committed to thoughtful guidance from your first enquiry through your journey.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative bg-white py-20 md:py-26">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[700px] text-center mb-12 md:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2.5 font-serif text-[34px] sm:text-[42px] md:text-[46px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#191919]"
          >
            Travel with Confidence.{" "}
            <span className="italic font-normal text-[#A87520]">
              Travel with AMAR.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="group rounded-[22px] border border-[#E9E1D4] bg-[#FAF8F3]/60 p-7 text-center transition-all duration-300 hover:bg-white hover:border-[#C49A43]/60 hover:shadow-[0_14px_34px_rgba(25,25,25,0.06)]"
              >
                <div className="mx-auto mb-5 flex h-13 w-13 items-center justify-center rounded-full border border-[#E9E1D4] bg-white transition-colors duration-300 group-hover:border-[#C49A43]/70">
                  <Icon className="h-5.5 w-5.5 text-[#A87520] stroke-[1.6]" />
                </div>
                <h3 className="font-serif text-[23px] font-semibold leading-snug text-[#191919]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#77716A]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
