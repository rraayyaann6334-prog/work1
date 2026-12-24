"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface ServicePageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbLabel: string;
  emeraldAccent?: boolean;
}

export default function ServicePageHero({
  eyebrow,
  title,
  accentWord,
  subtitle,
  image,
  imageAlt,
  breadcrumbLabel,
  emeraldAccent = false,
}: ServicePageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden ${
        emeraldAccent ? "bg-[#064B38]" : "bg-[#191919]"
      } text-white`}
    >
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          className={`absolute inset-0 ${
            emeraldAccent
              ? "bg-gradient-to-r from-[#064B38]/92 via-[#064B38]/75 to-[#064B38]/35"
              : "bg-gradient-to-r from-[#191919]/88 via-[#191919]/68 to-[#191919]/30"
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Subtle gold architectural bottom line */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A43] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-18 sm:py-24 lg:py-28">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-[12.5px] font-medium text-[#E9E1D4]/90"
        >
          <Link href="/" className="transition-colors hover:text-[#E5C16E]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C49A43]" />
          <span className="text-[#E5C16E]">{breadcrumbLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3.5 mb-4"
        >
          <span className="h-px w-10 bg-[#C49A43]" />
          <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#E5C16E] uppercase">
            {eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="max-w-[780px] font-serif text-[40px] sm:text-[52px] lg:text-[62px] font-semibold leading-[1.06] tracking-[-0.015em] text-white"
        >
          {title}{" "}
          {accentWord && (
            <span className="italic font-normal text-[#E5C16E]">
              {accentWord}
            </span>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-5 max-w-[600px] text-[15.5px] leading-[1.72] text-[#F5EFE4]/90"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
