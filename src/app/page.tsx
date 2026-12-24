import { MotionConfig } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServiceBar from "@/components/ServiceBar";
import TrustIndicators from "@/components/TrustIndicators";
import DestinationsPreview from "@/components/DestinationsPreview";
import GlobeSection from "@/components/GlobeSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PackagesSection from "@/components/PackagesSection";
import UmrahSection from "@/components/UmrahSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#191919]">
        <Header />
        <main>
          {/* Phase 1 Sections (Preserved) */}
          <HeroSection />
          <ServiceBar />
          <TrustIndicators />
          <DestinationsPreview />
          <GlobeSection />

          {/* Phase 2 Sections */}
          <AboutSection />
          <ServicesSection />
          <PackagesSection />
          <UmrahSection />
          <WhyChooseSection />
          <TestimonialsSection />
          <ContactSection />
          <MapSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
