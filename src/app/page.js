import Hero from "@/components/home/Hero";
import WelcomeSection from "@/components/home/WelcomeSection";
import CustomersSection from "@/components/home/CustomersSection";
import AccreditationsSection from "@/components/home/AccreditationsSection";
import BusinessLinesSection from "@/components/home/BusinessLinesSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import AffiliationsSection from "@/components/home/AffiliationsSection";
import SustainabilitySection from "@/components/home/SustainabilitySection";
import LatestUpdatesSection from "@/components/home/LatestUpdatesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <CustomersSection />
      <AccreditationsSection />
      <BusinessLinesSection />
      <IndustriesSection />
      <ServicesSection />
      <TestimonialsSection>
        <AffiliationsSection />
      </TestimonialsSection>
      <SustainabilitySection />
      <LatestUpdatesSection />
    </>
  );
}
