import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-care.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Caring team supporting a family member"
        className="w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
    </div>

    <div className="container relative z-10 py-32 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <div className="flex items-center gap-2 mb-6">
          <Heart size={20} className="text-accent" />
          <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">
            Disability &amp; Aged Care
          </span>
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight text-card mb-6">
          Your Journey to{" "}
          <span className="text-accent">Empowered Living</span>{" "}
          Starts Here
        </h1>

        <p className="text-lg md:text-xl text-card/80 font-body leading-relaxed mb-4 max-w-lg">
          Premium, person-centred care that honours independence, builds confidence, and celebrates every milestone.
        </p>

        <p className="text-sm font-body font-semibold text-accent mb-8">
          Proudly supporting 500+ families across the region.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link to="/contact">
            <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8 py-6 text-base">
              Get Started <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
          <Link to="/services">
            <Button
              variant="outline"
              className="rounded-full border-card/30 text-card hover:bg-card/10 font-body font-semibold px-8 py-6 text-base"
            >
              Our Services
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
