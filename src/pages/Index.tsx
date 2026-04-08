import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ImpactCounters from "@/components/ImpactCounters";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ServiceFinder from "@/components/ServiceFinder";

const Index = () => (
  <Layout>
    <HeroSection />
    <ImpactCounters />
    <ServicesSection />
    <WhyChooseUs />
    <Testimonials />
    <ServiceFinder />
  </Layout>
);

export default Index;
