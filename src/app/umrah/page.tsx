import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import {
  Plane,
  FileCheck2,
  Building2,
  Bus,
  HeartHandshake,
  ChevronRight,
} from "lucide-react";

const UMRAH_PILLARS = [
  {
    icon: HeartHandshake,
    title: "Umrah Package Enquiries",
    description:
      "Guidance on available Umrah package options tailored for individuals, families and groups.",
  },
  {
    icon: Plane,
    title: "Flight Assistance",
    description:
      "Support arranging convenient departure and return flights from your preferred city.",
  },
  {
    icon: FileCheck2,
    title: "Visa Assistance",
    description:
      "Documentation guidance and application support for Umrah travel requirements.",
  },
  {
    icon: Building2,
    title: "Accommodation Information",
    description:
      "Assistance reviewing suitable stay options in Makkah and Madinah based on your preferences.",
  },
  {
    icon: Bus,
    title: "Transportation Information",
    description:
      "Information regarding ground transfers between airports, Makkah and Madinah when offered.",
  },
];

const UMRAH_FAQS = [
  {
    question: "How can I enquire about upcoming Umrah travel dates?",
    answer:
      "Visit our Contact Us page or message us on WhatsApp with your preferred travel month and departure city, and our team will share current options directly.",
  },
  {
    question: "Do you display fixed hotel names or prices online?",
    answer:
      "Accommodation availability and package pricing vary by season and travel dates. We share confirmed details directly upon enquiry.",
  },
];

export default function UmrahPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#191919]">
      <Header />
      <main>
        {/* Bright Ivory & Champagne Gold Umrah Hero (no green tint/overlay) */}
        <section className="relative overflow-hidden bg-[#FAF8F2] border-b border-[#E9E1D4] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 text-[12.5px] font-medium text-[#77716A]"
            >
              <Link href="/" className="transition-colors hover:text-[#A87520]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#C49A43]" />
              <span className="text-[#A87520]">Umrah Packages</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left: Editorial Copy */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3.5 mb-4">
                  <span className="h-px w-10 bg-[#C49A43]" />
                  <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase">
                    Umrah Packages
                  </span>
                </div>

                <h1 className="font-serif text-[42px] sm:text-[52px] lg:text-[58px] font-semibold leading-[1.06] tracking-[-0.015em] text-[#191919]">
                  A Sacred Journey.{" "}
                  <span className="italic font-normal text-[#A87520]">
                    Thoughtfully Arranged.
                  </span>
                </h1>

                <p className="mt-5 text-[15.5px] leading-[1.75] text-[#5C564F]">
                  Dedicated travel arrangements and compassionate guidance to
                  help you plan your Umrah pilgrimage to Makkah and Madinah with
                  peace of mind.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/#contact"
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[13.5px] font-semibold"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>

              {/* Right: Clear, Bright Masjid al-Haram & Kaaba Photograph */}
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[26px] border border-[#D8C19A]/80 bg-white p-2.5 sm:p-3 shadow-[0_22px_56px_rgba(120,90,40,0.12)]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                    <Image
                      src="/images/umrah-kaaba.jpg"
                      alt="The Holy Kaaba at Masjid al-Haram in Makkah"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4K Landscape Umrah Video Section */}
        <section className="bg-white py-16 md:py-22 border-b border-[#E9E1D4]">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
            <div className="text-center mb-10">
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#A87520] uppercase">
                A Journey of Faith
              </span>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-semibold text-[#191919]">
                Experience the{" "}
                <span className="italic font-normal text-[#A87520]">
                  Spirit of Umrah
                </span>
              </h2>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-[#E9E1D4] bg-[#191919] shadow-[0_18px_46px_rgba(120,90,40,0.1)] aspect-video">
              <video
                src="/videos/amar_travel_landscape_4k.mp4"
                poster="/images/umrah-kaaba.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label="AMAR Tours & Travels 4K Umrah landscape video"
              />
            </div>
          </div>
        </section>

        {/* Assistance Pillars */}
        <section className="py-16 md:py-22 bg-[#FAF8F2]">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[740px] text-center mb-12">
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
                Makkah &amp; Madinah
              </span>
              <h2 className="mt-2 font-serif text-[36px] sm:text-[44px] font-semibold text-[#191919]">
                Thoughtful Support for Your Pilgrimage
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#77716A]">
                We assist families, individuals and groups with essential Umrah
                travel arrangements, keeping communication clear and respectful.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
              {UMRAH_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[22px] border border-[#E9E1D4] bg-white p-7 shadow-[0_8px_24px_rgba(120,90,40,0.04)]"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF8F2] border border-[#E9E1D4]">
                      <Icon className="h-5.5 w-5.5 text-[#A87520] stroke-[1.6]" />
                    </div>
                    <h3 className="font-serif text-[24px] font-semibold text-[#191919]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#77716A]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <ServiceEnquiryForm
              serviceName="Umrah Packages"
              heading="Plan Your Umrah Journey"
              description="Share your preferred travel month and group details on our Contact Us page so our team can assist you with available options."
            />
          </div>
        </section>

        <ServiceFAQ items={UMRAH_FAQS} />
      </main>
      <Footer />
    </div>
  );
}
