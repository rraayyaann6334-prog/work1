import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/services/ServicePageHero";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";
import { Calendar, Clock, Compass, MapPin, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "917558866866";

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: dest.seoTitle,
    description: dest.seoDescription,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const related = DESTINATIONS.filter(
    (d) => d.region === dest.region && d.slug !== dest.slug
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-[#191919]">
      <Header />
      <main>
        <ServicePageHero
          eyebrow={dest.region}
          title={dest.name}
          accentWord={dest.country !== dest.name ? `(${dest.country})` : undefined}
          subtitle={dest.description}
          image={dest.image}
          imageAlt={`${dest.name}, ${dest.country}`}
          breadcrumbLabel={dest.name}
        />

        <section className="py-16 md:py-22 bg-white">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            {/* Quick Info Strip */}
            <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5">
                <Clock className="h-5 w-5 text-[#A87520] shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716A]">
                    Suggested Duration
                  </p>
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {dest.suggestedDuration}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5">
                <Calendar className="h-5 w-5 text-[#A87520] shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716A]">
                    Best Time to Visit
                  </p>
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {dest.bestTimeToVisit}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E9E1D4] bg-[#FAF8F2] p-5">
                <MapPin className="h-5 w-5 text-[#A87520] shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716A]">
                    Region
                  </p>
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {dest.region}
                  </p>
                </div>
              </div>
            </div>

            {/* Attractions & Highlights */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-16">
              <div className="rounded-[22px] border border-[#E9E1D4] bg-[#FAF8F2]/60 p-7">
                <h2 className="font-serif text-[28px] font-semibold text-[#191919] mb-4">
                  Main Attractions
                </h2>
                <ul className="space-y-2.5">
                  {dest.attractions.map((a) => (
                    <li key={a} className="flex items-center gap-2.5 text-[14.5px] text-[#3A352F]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#A87520]" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[22px] border border-[#E9E1D4] bg-[#FAF8F2]/60 p-7">
                <h2 className="font-serif text-[28px] font-semibold text-[#191919] mb-4">
                  Things to Experience
                </h2>
                <ul className="space-y-2.5">
                  {dest.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-[14.5px] text-[#3A352F]">
                      <Compass className="h-4 w-4 shrink-0 text-[#064B38]" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hello AMAR Tours & Travels, I would like to plan a trip to ${dest.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold"
                >
                  Enquire on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Enquiry Form */}
            <ServiceEnquiryForm
              serviceName="Holiday Packages"
              heading={`Plan Your ${dest.name} Trip`}
              description={`Share your preferred travel dates and group size so our team can tailor your ${dest.name} itinerary.`}
              extraFields={[
                {
                  name: "destination",
                  label: "Destination",
                  type: "text",
                  placeholder: dest.name,
                },
                {
                  name: "travelDate",
                  label: "Preferred Travel Date",
                  type: "date",
                },
                {
                  name: "travellers",
                  label: "Travellers",
                  type: "number",
                  placeholder: "2",
                },
              ]}
            />

            {/* Related Destinations */}
            {related.length > 0 && (
              <div className="mt-16 pt-12 border-t border-[#E9E1D4]">
                <h2 className="font-serif text-[32px] font-semibold text-[#191919] mb-7">
                  More in {dest.region}
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/destinations/${r.slug}`}
                      className="group overflow-hidden rounded-[20px] border border-[#E9E1D4] bg-white shadow-xs transition-all hover:border-[#C49A43]"
                    >
                      <div className="relative aspect-[4/2.7]">
                        <Image
                          src={r.image}
                          alt={r.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <p className="font-serif text-[22px] font-semibold text-[#191919]">
                          {r.name}
                        </p>
                        <p className="text-[12px] text-[#77716A]">{r.country}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
