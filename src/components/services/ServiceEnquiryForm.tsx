import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

export interface ExtraField {
  name: string;
  label: string;
  type: "text" | "date" | "number" | "select";
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

interface ServiceEnquiryFormProps {
  serviceName: string;
  heading: string;
  description: string;
  extraFields?: ExtraField[];
  emeraldAccent?: boolean;
}

/**
 * Clean CTA redirect to the single website enquiry form on Contact Us (/#contact).
 * Duplicate embedded forms have been removed from service, package, and destination pages.
 */
export default function ServiceEnquiryForm({
  serviceName,
  heading,
  description,
  emeraldAccent = false,
}: ServiceEnquiryFormProps) {
  return (
    <div
      id="enquiry"
      className="rounded-[24px] border border-[#E9E1D4] bg-[#FAF8F2] p-8 sm:p-10 text-center shadow-[0_10px_28px_rgba(25,25,25,0.04)]"
    >
      <span
        className={`text-[11px] font-semibold tracking-[0.26em] uppercase ${
          emeraldAccent ? "text-[#064B38]" : "text-[#A87520]"
        }`}
      >
        {serviceName}
      </span>
      <h3 className="mt-2 font-serif text-[32px] sm:text-[36px] font-semibold text-[#191919]">
        {heading}
      </h3>
      <p className="mx-auto mt-2.5 max-w-[540px] text-[14.5px] leading-[1.68] text-[#77716A]">
        {description}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          href="/#contact"
          className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[13.5px] font-semibold"
        >
          Enquire on Contact Us
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            `Hello AMAR Tours & Travels, I would like to enquire about ${serviceName}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#C49A43]/70 bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#191919] transition-colors hover:border-[#A87520] hover:bg-[#FAF8F2]"
        >
          <MessageCircle className="h-4 w-4 text-[#064B38]" />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
