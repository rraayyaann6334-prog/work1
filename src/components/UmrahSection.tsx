"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Plane,
  FileCheck2,
  Building2,
  Bus,
  HeartHandshake,
  Play,
  Pause,
} from "lucide-react";

const UMRAH_ASSISTANCE = [
  { icon: HeartHandshake, label: "Umrah package enquiries" },
  { icon: Plane, label: "Flight assistance" },
  { icon: FileCheck2, label: "Visa assistance" },
  { icon: Building2, label: "Accommodation assistance" },
  { icon: Bus, label: "Transportation information, when offered" },
];

export default function UmrahSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="umrah"
      className="relative overflow-hidden bg-[#FAF8F3] py-20 md:py-28 border-y border-[#E9E1D4]"
    >
      {/* Subtle architectural curved motif */}
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[80px] w-full opacity-55"
        aria-hidden="true"
      >
        <path
          d="M0 90C360 15 1080 15 1440 90"
          stroke="#C49A43"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: 4K Landscape Umrah Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-[#191919] shadow-[0_20px_52px_rgba(120,90,40,0.12)] aspect-video">
              <video
                ref={videoRef}
                src="/videos/amar_travel_landscape_4k.mp4"
                poster="/images/umrah-kaaba.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label="AMAR Tours & Travels Umrah 4K landscape video"
              />
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={playing ? "Pause Umrah video" : "Play Umrah video"}
                className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm border border-white/25 transition-colors hover:bg-[#064B38] cursor-pointer"
              >
                {playing ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 ml-0.5" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Right: Editorial Umrah Content */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <span className="h-px w-10 bg-[#C49A43]" />
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase">
                A Journey of Faith
              </span>
            </div>

            <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.08] tracking-[-0.015em] text-[#191919]">
              Your Spiritual Journey{" "}
              <span className="italic font-normal text-[#A87520]">
                Begins Here.
              </span>
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.75] text-[#77716A] max-w-[540px]">
              Let us assist you in planning your Umrah journey with carefully
              arranged travel services and dedicated support.
            </p>

            {/* Included assistance points */}
            <ul className="mt-7 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
              {UMRAH_ASSISTANCE.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-[#E9E1D4] bg-white px-4 py-3 text-[13.5px] font-medium text-[#2A2622]"
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0 text-[#A87520] stroke-[1.6]" />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/services/umrah-packages"
                className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[13px] font-semibold tracking-wider uppercase"
              >
                Explore Umrah Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
