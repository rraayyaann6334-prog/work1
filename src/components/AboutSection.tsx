"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      {/* Subtle top warm hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E9E1D4] to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial image composition with subtle gold frame */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[460px]">
              {/* Offset delicate gold border frame */}
              <div
                className="pointer-events-none absolute -left-3 -top-3 sm:-left-4 sm:-top-4 h-full w-full rounded-[28px] border border-[#C49A43]/45"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[24px] border border-[#E9E1D4] bg-[#FAF8F3] shadow-[0_20px_54px_rgba(25,25,25,0.08)] aspect-[4/4.7]">
                <Image
                  src="/images/about-travel.jpg"
                  alt="Sunlit coastal luxury travel terrace representing AMAR Tours & Travels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Small floating decorative card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="absolute -bottom-5 -right-2 sm:-right-6 flex items-center gap-3 rounded-2xl border border-[#E9E1D4] bg-white/95 backdrop-blur-sm px-4 py-3 shadow-[0_14px_34px_rgba(25,25,25,0.09)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F3] border border-[#E9E1D4]">
                  <Compass className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
                </div>
                <div>
                  <p className="font-serif text-[16px] font-semibold leading-tight text-[#191919]">
                    Curated Journeys
                  </p>
                  <p className="text-[11.5px] text-[#77716A]">
                    Thoughtful travel planning
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Editorial content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <span className="h-px w-10 bg-[#C49A43]" />
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
                Get to Know Us
              </span>
            </div>

            <h2 className="font-serif text-[36px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#191919]">
              Every Journey Deserves Something{" "}
              <span className="italic font-normal text-[#A87520]">
                Extraordinary.
              </span>
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.75] text-[#77716A] max-w-[600px]">
              At AMAR Tours &amp; Travels, we bring together travel services
              designed to make your journeys simpler, more comfortable and
              memorable.
            </p>

            {/* Philosophy & Assistance columns */}
            <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[#E9E1D4] pt-7">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[#A87520]">
                  <Sparkles className="h-4 w-4 stroke-[1.7]" />
                  <h3 className="text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[#191919]">
                    Our Travel Philosophy
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.65] text-[#77716A]">
                  We believe travel should feel effortless from the very first
                  enquiry to your return home, shaped around your comfort and
                  priorities.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[#A87520]">
                  <Compass className="h-4 w-4 stroke-[1.7]" />
                  <h3 className="text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[#191919]">
                    Personalised Assistance
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.65] text-[#77716A]">
                  Whether arranging flights, visas, Umrah travel or holiday
                  escapes, our team offers attentive, straightforward guidance
                  at every step.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <Link
                href="#services-overview"
                className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[13.5px] font-semibold tracking-wide"
              >
                Explore Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
