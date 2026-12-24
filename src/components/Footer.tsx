import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services-overview" },
  { label: "Holiday Packages", href: "/holidays" },
  { label: "Umrah Packages", href: "/umrah" },
  { label: "Contact Us", href: "/#contact" },
];

const FOOTER_SERVICES = [
  { label: "Flight Booking", href: "/flights" },
  { label: "Visa Assistance", href: "/visa" },
  { label: "Holiday Packages", href: "/holidays" },
  { label: "Umrah Services", href: "/umrah" },
  { label: "Passport Assistance", href: "/passport" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E9E1D4] bg-[#FAF8F3] text-[#191919]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link href="#home" className="inline-flex flex-col items-start">
              <Image
                src="/images/amar-logo.png"
                alt="AMAR Tours & Travels"
                width={150}
                height={64}
                className="h-[46px] w-auto object-contain"
              />
              <span className="mt-0.5 pl-[42px] text-[9px] font-semibold tracking-[0.22em] text-[#3A2E1A] uppercase">
                TOURS &amp; TRAVELS
              </span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.7] text-[#77716A]">
              Explore extraordinary destinations and experience seamless
              journeys with AMAR Tours &amp; Travels. Your journey begins with
              us.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A87520]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#4A443D] transition-colors hover:text-[#A87520]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A87520]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#4A443D] transition-colors hover:text-[#A87520]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A87520]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px] text-[#4A443D]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A87520]" />
                <span>
                  Opp. HP Petrol Station, Poonoor, Unnikulam P.O, Calicut,
                  Kerala, India.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A87520]" />
                <div className="flex flex-col gap-0.5">
                  <a href="tel:+917034813597" className="hover:text-[#A87520]">
                    +91 70348 13597
                  </a>
                  <a href="tel:+917558866866" className="hover:text-[#A87520]">
                    +91 75588 66866
                  </a>
                  <a href="tel:+918075717840" className="hover:text-[#A87520]">
                    +91 80757 17840
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#A87520]" />
                <a
                  href="mailto:qamartoursprn@gmail.com"
                  className="hover:text-[#A87520]"
                >
                  qamartoursprn@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#A87520]" />
                <a
                  href="https://wa.me/917558866866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#A87520] hover:text-[#191919]"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#E9E1D4]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-3 px-4 py-6 text-center text-[12.5px] text-[#77716A] sm:flex-row sm:px-6 lg:px-10 sm:text-left">
          <p>&copy; 2026 AMAR Tours &amp; Travels. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#contact" className="hover:text-[#A87520]">
              Privacy Policy
            </a>
            <span className="h-3 w-px bg-[#D8C7A8]" aria-hidden="true" />
            <a href="#contact" className="hover:text-[#A87520]">
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
