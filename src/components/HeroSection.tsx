"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const SERVICE_TAGS = [
  "Flight Tickets",
  "Visa Assistance",
  "Holiday Packages",
  "Umrah",
  "Passport Services",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden marble-surface pt-8 pb-24 md:pt-10 md:pb-28 lg:pt-12 lg:pb-32"
    >
      {/* Subtle architectural curved wave background accents */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] w-full opacity-70"
        aria-hidden="true"
      >
        <path
          d="M0 320C220 260 420 420 720 350C1020 280 1220 190 1440 240V520H0V320Z"
          fill="url(#waveGrad1)"
        />
        <path
          d="M0 380C260 320 520 450 820 390C1120 330 1280 280 1440 310"
          stroke="#C49A43"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="waveGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5EFE4" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#EFE6D6" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle architectural left column accent (desktop) */}
      <div
        className="pointer-events-none hidden xl:block absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#EFE8DC]/70 to-transparent border-r border-[#E9E1D4]/50"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT CONTENT: ~42% (5 cols out of 12) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="flex items-center gap-4 mb-5"
            >
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#3A352F] uppercase">
                AMAR Tours &amp; Travels
              </span>
              <span className="h-px w-14 bg-gradient-to-r from-[#C49A43] to-transparent" />
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
              className="font-serif text-[36px] sm:text-[56px] xl:text-[64px] font-semibold leading-[1.06] tracking-[-0.015em] text-[#191919]"
            >
              Your Journey Begins
              <br />
              <span className="italic font-normal text-[#A87520]">
                With Us.
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
              className="mt-5 max-w-[460px] text-[15px] leading-[1.68] text-[#77716A]"
            >
              Discover the world with AMAR Tours &amp; Travels. From
              unforgettable holidays to seamless travel assistance, we help make
              every journey special.
            </motion.p>

            {/* Service Labels Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] sm:text-[12.5px] font-medium text-[#3D3730]"
            >
              {SERVICE_TAGS.map((tag, idx) => (
                <span key={tag} className="flex items-center gap-2.5">
                  <span>{tag}</span>
                  {idx < SERVICE_TAGS.length - 1 && (
                    <span className="h-3 w-px bg-[#C49A43]/60" />
                  )}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="#destinations"
                className="inline-flex items-center gap-2 rounded-full bg-[#064B38] px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#053B2C] hover:shadow-[0_10px_24px_rgba(6,75,56,0.22)]"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="#contact"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-semibold tracking-wide"
              >
                Plan Your Journey
              </Link>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20AMAR%20Tours%20%26%20Travels%2C%20I%20would%20like%20assistance%20with%20my%20travel%20plans.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C49A43]/70 bg-white/85 px-5 py-3.5 text-[13px] font-medium text-[#191919] transition-all duration-200 hover:border-[#A87520] hover:bg-[#FAF8F2] hover:text-[#064B38]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  className="h-[17px] w-[17px] fill-[#064B38] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Enquiry
              </a>
            </motion.div>
          </div>

          {/* RIGHT IMAGE: ~58% (7 cols out of 12) — Signature Architectural Arch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative flex justify-center lg:justify-end"
          >
            {/* Outer architectural ivory & gold frame */}
            <div className="relative w-full max-w-[760px] rounded-t-[260px] sm:rounded-t-[320px] rounded-b-[28px] bg-gradient-to-b from-[#FAF5EB] via-[#F2E8D6] to-[#E8DAC2] p-[12px] sm:p-[16px] shadow-[0_26px_70px_rgba(120,90,40,0.16)] border border-[#D8C19A]/70">
              {/* Inner champagne-gold ornamental outline */}
              <div className="relative overflow-hidden rounded-t-[246px] sm:rounded-t-[304px] rounded-b-[18px] border-2 border-[#C49A43]/65 bg-[#191919] aspect-[16/10] sm:aspect-[16/9.6]">
                <Image
                  src="/images/hero-dubai.jpg"
                  alt="Dubai skyline at sunset featuring Burj Khalifa and ascending passenger airplane"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
                {/* Subtle golden-hour vignette inside arch */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-t-[246px] sm:rounded-t-[304px] rounded-b-[18px] shadow-[inset_0_0_48px_rgba(25,20,10,0.22)]"
                  aria-hidden="true"
                />
              </div>

              {/* Delicate champagne-gold keystone accent at top of arch */}
              <div
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 h-2 w-12 rounded-full bg-gradient-to-r from-transparent via-[#C49A43]/80 to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
