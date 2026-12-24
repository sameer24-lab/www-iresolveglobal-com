import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofStrip from "@/components/SocialProofStrip";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ComparisonSection from "@/components/ComparisonSection";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ExitIntentPopup from "@/components/ExitIntentPopup";

const Index = () => (
  <div className="relative min-h-screen overflow-x-clip">
    {/* Page-wide background: still, so the hero pipeline is the only thing moving */}
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(60rem 40rem at 85% 0%, hsl(var(--primary) / 0.16), transparent 70%), radial-gradient(50rem 36rem at 0% 100%, hsl(var(--primary) / 0.09), transparent 70%)",
      }}
    />

    <div className="relative z-10">
      <Header />
      <HeroSection />
      <SocialProofStrip />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ComparisonSection />
      <ProcessSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
    <FloatingWhatsApp />
    <ExitIntentPopup />
  </div>
);

export default Index;
