import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { FileCheck2, ShieldAlert, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const VISA_CATEGORIES = [
  {
    title: "Tourist Visa Assistance",
    description:
      "Guidance on application checklists and supporting documents for leisure and holiday travel.",
  },
  {
    title: "Visit Visa Assistance",
    description:
      "Structured documentation support for visiting family, friends or personal travel abroad.",
  },
  {
    title: "Business Visa Assistance",
    description:
      "Assistance organising invitation letters, travel itineraries and required submission documents.",
  },
];

const DESTINATIONS = [
  {
    country: "Dubai (UAE)",
    category: "Tourist & Visit Visa",
    image: "/images/dest-dubai.jpg",
    documents:
      "Valid passport copy, passport-size photograph and supporting travel details as applicable.",
  },
  {
    country: "Turkey",
    category: "Tourist & Business Visa",
    image: "/images/dest-turkey.jpg",
    documents:
      "Valid passport, photographs, travel itinerary and financial/employment documents as required.",
  },
  {
    country: "Singapore",
    category: "Tourist & Visit Visa",
    image: "/images/dest-singapore.jpg",
    documents:
      "Valid passport, completed application form, photographs and supporting travel proof.",
  },
  {
    country: "Switzerland (Schengen)",
    category: "Tourist & Business Visa",
    image: "/images/dest-switzerland.jpg",
    documents:
      "Valid passport, travel insurance, itinerary, accommodation details and supporting financial records.",
  },
];

const VISA_FAQS = [
  {
    question: "Do you guarantee visa approval?",
    answer:
      "No. Visa approval, refusal and processing times are determined solely by the respective embassy, consulate or immigration authorities. We provide documentation and application guidance.",
  },
  {
    question: "How long does visa processing take?",
    answer:
      "Processing timelines vary by destination, nationality and season. We recommend enquiring well ahead of your planned travel dates.",
  },
  {
    question: "Can you help review my documents before submission?",
    answer:
      "Yes. Our team assists with reviewing your checklist to help ensure your application is properly prepared before submission.",
  },
];

export default function VisaPage() {
  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow="Visa Assistance"
          title="Your Gateway to the"
          accentWord="World."
          subtitle="Clear visa application guidance and documentation support for tourist, visit and business travel to destinations worldwide."
          image="/images/dest-turkey.jpg"
          imageAlt="Grand historic skyline representing international visa assistance"
          breadcrumbLabel="Visa Assistance"
        />

        {/* Categories */}
        <section className="bg-white py-16 md:py-22">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[740px] text-center mb-12">
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
                Documentation &amp; Guidance
              </span>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-semibold text-[#191919]">
                Visa Categories We Assist With
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-14">
              {VISA_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-[22px] border border-[#E9E1D4] bg-[#FAF8F2]/70 p-7"
                >
                  <FileCheck2 className="h-6 w-6 text-[#A87520] stroke-[1.6] mb-4" />
                  <h3 className="font-serif text-[25px] font-semibold text-[#191919]">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#77716A]">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Important disclaimer */}
            <div className="mb-14 flex items-start gap-3.5 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5 text-[13.5px] leading-[1.65] text-[#4A443D]">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#A87520]" />
              <p>
                <strong className="text-[#191919]">Important Notice:</strong>{" "}
                AMAR Tours &amp; Travels provides visa guidance and
                documentation assistance only. Final visa approval, refusal and
                processing durations are determined solely by the relevant
                embassy, consulate or government authorities.
              </p>
            </div>

            {/* Country Cards */}
            <h3 className="font-serif text-[32px] font-semibold text-[#191919] mb-7">
              Popular Visa Destinations
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
              {DESTINATIONS.map((dest) => (
                <div
                  key={dest.country}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#E9E1D4] bg-white shadow-[0_8px_24px_rgba(25,25,25,0.04)]"
                >
                  <div className="relative aspect-[4/2.7]">
                    <Image
                      src={dest.image}
                      alt={dest.country}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A87520]">
                        {dest.category}
                      </p>
                      <h4 className="mt-1 font-serif text-[23px] font-semibold text-[#191919]">
                        {dest.country}
                      </h4>
                      <p className="mt-2 text-[13px] leading-[1.6] text-[#77716A]">
                        {dest.documents}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hello AMAR Tours & Travels, I need visa assistance for ${dest.country}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#A87520] hover:text-[#191919]"
                    >
                      Enquire Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <ServiceEnquiryForm
              serviceName="Visa Assistance"
              heading="Start Your Visa Enquiry"
              description="Share your destination country and visa category for personalised documentation guidance."
              extraFields={[
                {
                  name: "country",
                  label: "Destination Country",
                  type: "text",
                  placeholder: "e.g. Dubai, Turkey, UK",
                },
                {
                  name: "visaType",
                  label: "Visa Category",
                  type: "select",
                  options: ["Tourist Visa", "Visit Visa", "Business Visa"],
                },
                {
                  name: "travelDate",
                  label: "Intended Travel Date",
                  type: "date",
                },
              ]}
            />
          </div>
        </section>

        <ServiceFAQ items={VISA_FAQS} />
      </main>
      <Footer />
    </div>
  );
}
