import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { BookOpenCheck, RefreshCw, FileText, ShieldAlert } from "lucide-react";

const PASSPORT_SERVICES = [
  {
    icon: BookOpenCheck,
    title: "New Passport Guidance",
    description:
      "Clear assistance helping first-time applicants understand required documents and application steps.",
  },
  {
    icon: RefreshCw,
    title: "Renewal Assistance",
    description:
      "Support preparing applications for passport renewals or updating personal details.",
  },
  {
    icon: FileText,
    title: "Documentation Guidance",
    description:
      "Checklist review to help reduce errors and ensure supporting documents are properly organised.",
  },
];

const PASSPORT_FAQS = [
  {
    question: "Are you an official government passport office?",
    answer:
      "No. AMAR Tours & Travels provides independent documentation and application assistance. Official passport processing, verification and issuance are handled exclusively by the Government of India / Passport Seva.",
  },
  {
    question: "What documents should I bring when enquiring?",
    answer:
      "Bring any existing passport (for renewals), valid identity/address proofs and relevant supporting documents so our team can review your requirements.",
  },
];

export default function PassportPage() {
  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow="Passport Services"
          title="Your Passport to"
          accentWord="New Possibilities."
          subtitle="Straightforward guidance and documentation assistance for new passport applications and renewals."
          image="/images/about-travel.jpg"
          imageAlt="Sunlit international travel lounge terrace"
          breadcrumbLabel="Passport Services"
        />

        <section className="bg-white py-16 md:py-22">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[740px] text-center mb-12">
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
                Application Assistance
              </span>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-semibold text-[#191919]">
                How We Assist With Your Passport
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-12">
              {PASSPORT_SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[22px] border border-[#E9E1D4] bg-[#FAF8F2]/70 p-7"
                  >
                    <Icon className="h-6 w-6 text-[#A87520] stroke-[1.6] mb-4" />
                    <h3 className="font-serif text-[25px] font-semibold text-[#191919]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#77716A]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mb-14 flex items-start gap-3.5 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5 text-[13.5px] leading-[1.65] text-[#4A443D]">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#A87520]" />
              <p>
                <strong className="text-[#191919]">Important Notice:</strong>{" "}
                AMAR Tours &amp; Travels offers independent travel agency
                assistance with passport documentation and application guidance.
                Official appointment scheduling, verification, approval and
                issuance are carried out solely by the relevant government
                passport authorities.
              </p>
            </div>

            <ServiceEnquiryForm
              serviceName="Passport Services"
              heading="Request Passport Assistance"
              description="Let us know whether you need a new passport or renewal guidance."
              extraFields={[
                {
                  name: "applicationType",
                  label: "Application Type",
                  type: "select",
                  options: ["New Passport", "Passport Renewal", "Documentation Guidance"],
                },
              ]}
            />
          </div>
        </section>

        <ServiceFAQ items={PASSPORT_FAQS} />
      </main>
      <Footer />
    </div>
  );
}
