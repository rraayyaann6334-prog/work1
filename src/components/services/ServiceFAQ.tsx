"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceFAQProps {
  title?: string;
  items: FAQItem[];
}

export default function ServiceFAQ({
  title = "Frequently Asked Questions",
  items,
}: ServiceFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FAF8F2] py-16 md:py-22 border-t border-[#E9E1D4]">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
            Helpful Information
          </span>
          <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-semibold text-[#191919]">
            {title}
          </h2>
        </div>

        <div className="space-y-3.5">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#E9E1D4] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAF8F2]/60 cursor-pointer"
                >
                  <span className="font-serif text-[20px] font-semibold text-[#191919]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A87520] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F0EAE0] px-6 py-4 text-[14.5px] leading-[1.7] text-[#77716A]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
