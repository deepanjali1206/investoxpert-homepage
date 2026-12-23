
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustedDevelopers from "@/components/TrustedDevelopers";
import FeaturedProjects from "@/components/FeaturedProjects";
import MarketSection from "@/components/MarketSection";
import MarketIntelligence from "@/components/MarketIntelligence";
import AwardsSection from "@/components/AwardsSection";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";
import OurPresence from "@/components/OurPresence";
import Testimonials from "@/components/Testimonials";
import EventsSection from "@/components/EventsSection";
import InvestmentJourney from "@/components/InvestmentJourney";
import ValuesSection from "@/components/ValuesSection";
import DreamHomeCTA from "@/components/DreamHomeCTA";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustedDevelopers />
      <FeaturedProjects />
      <MarketSection />
      <MarketIntelligence />
      <AwardsSection />
      <WhyInvestoXpert />
      <OurPresence />
      <Testimonials />
      <EventsSection />
      <InvestmentJourney />
      <ValuesSection />
      <DreamHomeCTA />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
