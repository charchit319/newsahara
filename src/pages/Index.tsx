import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImpactCounters from "@/components/ImpactCounters";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ServiceFinder from "@/components/ServiceFinder";
import Footer from "@/components/Footer";
import AccessibilityWidget from "@/components/AccessibilityWidget";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <ImpactCounters />
    <ServicesSection />
    <WhyChooseUs />
    <Testimonials />
    <ServiceFinder />
    <Footer />
    <AccessibilityWidget />
  </div>
);

export default Index;
