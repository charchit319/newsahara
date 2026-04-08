import { motion } from "framer-motion";
import { Home, Users, ClipboardList, Compass, HeartHandshake, Accessibility } from "lucide-react";

const services = [
  { icon: Home, title: "Home Care", desc: "Personalised in-home support for daily living, personal care, and household tasks." },
  { icon: Users, title: "Community Participation", desc: "Social and recreational activities that build connections and confidence." },
  { icon: ClipboardList, title: "Support Coordination", desc: "Expert guidance navigating the NDIS to maximise your plan's value." },
  { icon: Compass, title: "Life Skills Development", desc: "Building independence through practical skills training and mentorship." },
  { icon: HeartHandshake, title: "Respite Care", desc: "Short-term relief for carers while ensuring quality care for participants." },
  { icon: Accessibility, title: "Specialist Disability", desc: "Complex care and high-intensity support from trained professionals." },
];

const ServicesSection = () => (
  <section id="services" className="py-24 md:py-32 sahara-pathway">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">What We Offer</span>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl mt-3 text-foreground">
          Our Services
        </h2>
        <p className="mt-4 text-muted-foreground font-body max-w-xl mx-auto">
          Comprehensive, NDIS-registered services designed around your unique goals and aspirations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-card rounded-2xl border border-border p-8 hover:shadow-xl hover:border-primary/30 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-xl bg-sahara-teal-light flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
              <s.icon size={28} className="text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-xl mb-2 text-foreground">{s.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
