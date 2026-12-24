"use client";

import { motion } from "framer-motion";
import { Headphones, ShieldCheck, Award, Clock } from "lucide-react";

const INDICATORS = [
  {
    icon: Headphones,
    title: "Personalised Support",
    description: "End-to-end travel assistance",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Reliable",
    description: "Safe and secure bookings",
  },
  {
    icon: Award,
    title: "Best Packages",
    description: "Value for every traveller",
  },
  {
    icon: Clock,
    title: "Travel Assistance",
    description: "Dedicated guidance throughout",
  },
];

export default function TrustIndicators() {
  return (
    <section
      id="trust"
      className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 pt-10 pb-8 md:pt-12 md:pb-10"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {INDICATORS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: "easeOut" }}
              className="relative flex items-center justify-start sm:justify-center gap-3.5 px-4 py-2"
            >
              {/* Subtle vertical separator on desktop */}
              {idx > 0 && (
                <span
                  className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-9 w-px bg-[#E9E1D4]"
                  aria-hidden="true"
                />
              )}

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E1D4] bg-[#FAF8F3]">
                <Icon className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-[14px] font-semibold tracking-tight text-[#191919]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#77716A]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
