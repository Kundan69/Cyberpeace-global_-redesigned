import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { ImpactStatsSection } from "@/components/home/ImpactStatsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { InitiativesSection } from "@/components/home/InitiativesSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { GlobalImpactSection } from "@/components/home/GlobalImpactSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { EventsSection } from "@/components/home/EventsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactCTASection } from "@/components/home/ContactCTASection";

export default function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <ImpactStatsSection />
      <AboutSection />
      <InitiativesSection />
      <ProgramsSection />
      <GlobalImpactSection />
      <PartnersSection />
      <ResearchSection />
      <EventsSection />
      <TestimonialsSection />
      <ContactCTASection />
    </PageLayout>
  );
}