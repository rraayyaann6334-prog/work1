"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export interface Testimonial {
  id: string;
  quote: string;
  author?: string;
  rating?: number;
}

interface TestimonialsSectionProps {
  /** Verified customer testimonials populated later via admin dashboard */
  testimonials?: Testimonial[];
}

export default function TestimonialsSection({
  testimonials = [],
}: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="relative bg-[#FAF8F3] py-20 md:py-24 border-t border-[#E9E1D4]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[680px] text-center mb-10 md:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            Traveller Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2.5 font-serif text-[34px] sm:text-[42px] md:text-[46px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#191919]"
          >
            Experiences That Speak for{" "}
            <span className="italic font-normal text-[#A87520]">
              Themselves.
            </span>
          </motion.h2>
        </div>

        {testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-[720px] rounded-[24px] border border-dashed border-[#D8C7A8] bg-white px-6 py-14 text-center shadow-[0_10px_28px_rgba(25,25,25,0.03)]"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E9E1D4] bg-[#FAF8F3]">
              <Quote className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
            </div>
            <h3 className="font-serif text-[26px] font-semibold text-[#191919]">
              Verified Traveller Reviews Coming Soon
            </h3>
            <p className="mx-auto mt-2.5 max-w-[480px] text-[14px] leading-[1.68] text-[#77716A]">
              We publish only genuine, verified experiences shared by our
              travellers. Reviews will appear here once approved.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-[22px] border border-[#E9E1D4] bg-white p-7 shadow-[0_8px_24px_rgba(25,25,25,0.04)]"
              >
                <Quote className="h-5 w-5 text-[#C49A43] mb-4" />
                <p className="text-[14.5px] leading-[1.7] text-[#3A352F]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                {t.author && (
                  <p className="mt-5 text-[13px] font-semibold text-[#191919]">
                    {t.author}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
