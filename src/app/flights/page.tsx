import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import { Plane, Globe2, Clock, Headphones } from "lucide-react";

const BENEFITS = [
  {
    icon: Plane,
    title: "Domestic & International",
    description:
      "Booking assistance for regional routes across India as well as international destinations worldwide.",
  },
  {
    icon: Globe2,
    title: "One-Way & Round-Trip",
    description:
      "Flexible enquiries tailored to one-way, round-trip or multi-city itineraries.",
  },
  {
    icon: Clock,
    title: "Schedule-Friendly Options",
    description:
      "We help compare convenient flight timings and cabin classes based on your travel plans.",
  },
  {
    icon: Headphones,
    title: "Personalised Support",
    description:
      "Direct assistance from our team for booking changes, baggage guidance and itinerary queries.",
  },
];

const FLIGHT_FAQS = [
  {
    question: "Can I enquire for both domestic and international flights?",
    answer:
      "Yes. Our team assists with both domestic flights within India and international departures worldwide.",
  },
  {
    question: "Do you display live flight prices on this page?",
    answer:
      "Live airline fares fluctuate frequently. Submit your travel details or message us on WhatsApp so our team can share current available options directly.",
  },
  {
    question: "Can I request group or family flight bookings?",
    answer:
      "Yes. Simply specify the total number of passengers in the enquiry form and our team will coordinate suitable options for your group.",
  },
];

export default function FlightsPage() {
  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow="Flight Booking"
          title="Your Journey Begins with the"
          accentWord="Perfect Flight."
          subtitle="Domestic and international flight ticket assistance arranged thoughtfully around your preferred dates, routes and cabin class."
          image="/images/hero-dubai.jpg"
          imageAlt="Commercial passenger aircraft flying above Dubai skyline at sunset"
          breadcrumbLabel="Flight Booking"
        />

        {/* Intro & Benefits */}
        <section className="bg-white py-16 md:py-22">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[740px] text-center mb-12">
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#A87520] uppercase">
                Seamless Air Travel
              </span>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-semibold text-[#191919]">
                Personalised Flight Booking Assistance
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#77716A]">
                Share your route and travel preferences below. Our team will
                assist you directly with suitable flight options without live
                price guesswork.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[20px] border border-[#E9E1D4] bg-[#FAF8F2]/70 p-6 text-center"
                  >
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E9E1D4] bg-white">
                      <Icon className="h-5 w-5 text-[#A87520] stroke-[1.6]" />
                    </div>
                    <h3 className="font-serif text-[22px] font-semibold text-[#191919]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#77716A]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <ServiceEnquiryForm
              serviceName="Flight Booking"
              heading="Request Flight Options"
              description="Fill in your trip details and we will follow up with suitable routes and fare options."
              extraFields={[
                {
                  name: "tripType",
                  label: "Trip Type",
                  type: "select",
                  options: ["One-Way", "Round-Trip"],
                },
                {
                  name: "departureCity",
                  label: "Departure City",
                  type: "text",
                  placeholder: "e.g. Calicut (CCJ)",
                },
                {
                  name: "destinationCity",
                  label: "Destination City",
                  type: "text",
                  placeholder: "e.g. Dubai (DXB)",
                },
                {
                  name: "departureDate",
                  label: "Departure Date",
                  type: "date",
                },
                {
                  name: "returnDate",
                  label: "Return Date (if round-trip)",
                  type: "date",
                },
                {
                  name: "passengers",
                  label: "Passengers",
                  type: "number",
                  placeholder: "1",
                },
                {
                  name: "travelClass",
                  label: "Travel Class",
                  type: "select",
                  options: ["Economy", "Premium Economy", "Business", "First Class"],
                },
              ]}
            />
          </div>
        </section>

        <ServiceFAQ items={FLIGHT_FAQS} />
      </main>
      <Footer />
    </div>
  );
}
