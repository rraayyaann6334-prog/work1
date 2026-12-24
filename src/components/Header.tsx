"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, PhoneCall } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";
const DISPLAY_PHONE = "+91 75588 66866";

const SERVICE_DROPDOWN = [
  { label: "Flight Tickets", href: "/flights" },
  { label: "Visa Assistance", href: "/visa" },
  { label: "Holiday Packages", href: "/holidays" },
  { label: "Umrah Packages", href: "/umrah" },
  { label: "Passport Services", href: "/passport" },
];

const NAV_ITEMS = [
  { label: "Home", href: "/", id: "home" },
  { label: "About Us", href: "/#about", id: "about" },
  { label: "Services", href: "/#services-overview", id: "services", hasDropdown: true },
  { label: "Holiday Packages", href: "/holidays", id: "holidays" },
  { label: "Umrah Packages", href: "/umrah", id: "umrah" },
  { label: "Visa & Passport", href: "/visa", id: "visa" },
  { label: "Contact Us", href: "/#contact", id: "contact" },
];

export default function Header() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(25,25,25,0.06)] border-b border-[#E9E1D4]"
          : "bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E9E1D4]/70"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Original Logo + subtle divider */}
        <div className="flex items-center gap-5 shrink-0">
          <Link
            href="#home"
            onClick={() => setActive("home")}
            className="flex flex-col items-start leading-none group"
            aria-label="AMAR Tours & Travels Home"
          >
            <Image
              src="/images/amar-logo.png"
              alt="AMAR Tours & Travels"
              width={136}
              height={58}
              priority
              className="h-[42px] w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
            <span className="mt-0.5 pl-[38px] text-[8.5px] font-semibold tracking-[0.22em] text-[#3A2E1A] uppercase">
              TOURS &amp; TRAVELS
            </span>
          </Link>
          <span className="hidden xl:block h-7 w-px bg-[#E9E1D4]" />
        </div>

        {/* Centre: Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActive(item.id);
                      setDropdownOpen((prev) => !prev);
                    }}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-[#F3EAD6] text-[#191919]"
                        : "text-[#2A2622] hover:text-[#A87520]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180 text-[#A87520]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-2 w-56"
                      >
                        <div className="rounded-2xl border border-[#E9E1D4] bg-white p-2 shadow-[0_14px_38px_rgba(25,25,25,0.08)]">
                          {SERVICE_DROPDOWN.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => {
                                setDropdownOpen(false);
                                setActive("services");
                              }}
                              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#2A2622] transition-colors hover:bg-[#FAF8F3] hover:text-[#A87520]"
                            >
                              {sub.label}
                              <span className="h-1.5 w-1.5 rounded-full bg-[#C49A43]/40" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActive(item.id)}
                className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-[#F3EAD6] text-[#191919]"
                    : "text-[#2A2622] hover:text-[#A87520]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Gold WhatsApp CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20AMAR%20Tours%20%26%20Travels%2C%20I%20would%20like%20to%20plan%20a%20trip.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hidden sm:inline-flex items-center gap-2 rounded-full px-4 xl:px-5 py-2.5 text-[13.5px] font-semibold tracking-wide whitespace-nowrap"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              className="h-[17px] w-[17px] fill-current shrink-0"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {DISPLAY_PHONE}
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E9E1D4] bg-white text-[#191919] transition-colors hover:border-[#C49A43]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-[#E9E1D4] bg-white"
          >
            <div className="space-y-1 px-5 py-5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  className={`block rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                    active === item.id
                      ? "bg-[#F3EAD6] text-[#191919]"
                      : "text-[#2A2622] hover:bg-[#FAF8F3] hover:text-[#A87520]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#E9E1D4]">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold"
                >
                  <PhoneCall className="h-4 w-4" />
                  WhatsApp: {DISPLAY_PHONE}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
