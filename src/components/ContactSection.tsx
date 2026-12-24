"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

const PHONE_NUMBERS = [
  { display: "+91 70348 13597", href: "tel:+917034813597" },
  { display: "+91 75588 66866", href: "tel:+917558866866" },
  { display: "+91 80757 17840", href: "tel:+918075717840" },
];

const SERVICE_OPTIONS = [
  "Flight Booking",
  "Visa Assistance",
  "Holiday Packages",
  "Umrah Packages",
  "Passport Services",
];

interface EnquiryForm {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  destination: string;
  travelDate: string;
  travellers: string;
  message: string;
}

const INITIAL_FORM: EnquiryForm = {
  fullName: "",
  phone: "",
  email: "",
  service: "Holiday Packages",
  destination: "",
  travelDate: "",
  travellers: "2",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<EnquiryForm>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildWhatsAppText = () =>
    [
      "NEW CUSTOMER ENQUIRY – AMAR TOURS & TRAVELS",
      "",
      "Hello AMAR Tours & Travels,",
      "",
      "I would like to enquire about your services.",
      "",
      "Customer Details:",
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      "",
      "Travel Details:",
      `Service: ${form.service}`,
      `Destination: ${form.destination.trim() || "Not specified"}`,
      `Travel Date: ${form.travelDate || "Not specified"}`,
      `Travellers: ${form.travellers || "1"}`,
      "",
      "Additional Requirements:",
      form.message.trim() || "None",
      "",
      "Please contact me regarding this enquiry.",
      "",
      "Thank you.",
    ].join("\n");

  const getWhatsAppUrl = () =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildWhatsAppText()
    )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError("Please enter your full name and phone number.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    // Open WhatsApp immediately with pre-filled enquiry message
    const waUrl = getWhatsAppUrl();
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Non-blocking save to Supabase backend when configured
    fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => {});

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-white py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[680px] text-center mb-12 md:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#A87520] uppercase"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2.5 font-serif text-[36px] sm:text-[44px] md:text-[48px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#191919]"
          >
            Let&apos;s Plan Your{" "}
            <span className="italic font-normal text-[#A87520]">
              Next Journey.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-[24px] border border-[#E9E1D4] bg-[#FAF8F3] p-7 sm:p-9"
          >
            <div>
              <h3 className="font-serif text-[28px] font-semibold text-[#191919]">
                AMAR Tours &amp; Travels
              </h3>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#77716A]">
                Reach out to our team for flight tickets, visa assistance,
                holiday itineraries, Umrah packages or passport services.
              </p>

              <div className="mt-8 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E1D4] bg-white">
                    <MapPin className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A87520]">
                      Office Address
                    </p>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2A2622]">
                      Opp. HP Petrol Station,
                      <br />
                      Poonoor, Unnikulam P.O,
                      <br />
                      Calicut, Kerala, India.
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E1D4] bg-white">
                    <Mail className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A87520]">
                      Email Us
                    </p>
                    <a
                      href="mailto:qamartoursprn@gmail.com"
                      className="mt-1 inline-block text-[14.5px] font-medium text-[#191919] transition-colors hover:text-[#A87520]"
                    >
                      qamartoursprn@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E1D4] bg-white">
                    <Phone className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A87520]">
                      Phone
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {PHONE_NUMBERS.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="text-[14.5px] font-medium text-[#191919] transition-colors hover:text-[#A87520]"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-[#E9E1D4]">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello AMAR Tours & Travels, I would like to enquire about your travel services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-[24px] border border-[#E9E1D4] bg-white p-7 sm:p-9 shadow-[0_14px_40px_rgba(25,25,25,0.05)]"
          >
            {submitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center py-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EAD6] text-[#A87520]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-[30px] font-semibold text-[#191919]">
                  WhatsApp Opened with Your Enquiry
                </h3>
                <p className="mt-2 max-w-[440px] text-[14.5px] leading-[1.68] text-[#77716A]">
                  Please press <strong>Send</strong> inside WhatsApp to deliver
                  your enquiry to AMAR Tours &amp; Travels. If WhatsApp did not
                  open automatically, use the buttons below.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold"
                  >
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-full border border-[#C49A43]/70 bg-white px-6 py-2.5 text-[13px] font-semibold text-[#191919] transition-colors hover:border-[#A87520] cursor-pointer"
                  >
                    {copied ? "Message Copied!" : "Copy Enquiry Message"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="rounded-full border border-[#E9E1D4] bg-white px-6 py-2.5 text-[13px] font-semibold text-[#191919] transition-colors hover:border-[#C49A43] cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Full Name <span className="text-[#A87520]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Phone Number <span className="text-[#A87520]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Service Required
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="destination"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Destination
                    </label>
                    <input
                      id="destination"
                      type="text"
                      value={form.destination}
                      onChange={(e) =>
                        setForm({ ...form, destination: e.target.value })
                      }
                      placeholder="e.g. Dubai"
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="travelDate"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Travel Date
                    </label>
                    <input
                      id="travelDate"
                      type="date"
                      value={form.travelDate}
                      onChange={(e) =>
                        setForm({ ...form, travelDate: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="travellers"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                    >
                      Travellers
                    </label>
                    <input
                      id="travellers"
                      type="number"
                      min="1"
                      max="99"
                      value={form.travellers}
                      onChange={(e) =>
                        setForm({ ...form, travellers: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Share your travel preferences or questions..."
                    className="w-full resize-none rounded-xl border border-[#E9E1D4] bg-[#FAF8F3]/60 px-4 py-3 text-[14px] text-[#191919] outline-none transition-colors focus:border-[#C49A43] focus:bg-white"
                  />
                </div>

                {error && (
                  <p className="text-[13px] font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[13.5px] font-semibold tracking-wide disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
