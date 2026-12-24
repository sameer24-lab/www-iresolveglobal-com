import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import HeroSection from "@/components/HeroSection";
import ClientList from "@/components/ClientList";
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
    <PageMeta
      title="iResolve Global | AI Workflow Automation for IT Firms"
      description="iResolve Global builds AI automations for IT firms and small organizations, starting with lead and proposal follow-up. You work directly with the founder."
      path="/"
    />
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
      <ClientList />
      <AboutSection hideStepsOnPhone />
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
