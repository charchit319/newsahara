import { motion } from "framer-motion";
import { ShieldCheck, Clock, Smile, Lightbulb } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "NDIS Registered", desc: "Fully registered and compliant, giving you peace of mind with every service." },
  { icon: Clock, title: "Flexible Scheduling", desc: "Services tailored to your routine — morning, evening, weekends or holidays." },
  { icon: Smile, title: "Person-Centred", desc: "Every care plan is uniquely designed around your strengths and goals." },
  { icon: Lightbulb, title: "Culturally Aware", desc: "A diverse team trained in culturally sensitive and inclusive care practices." },
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-24 md:py-32 bg-sahara-deep">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">
          Our Difference
        </span>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl mt-3 text-card">
          Why Choose Sahara Care
        </h2>
        <p className="mt-4 text-card/70 font-body max-w-xl mx-auto">
          We go beyond care — we build partnerships rooted in trust, dignity, and shared purpose.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="text-center p-8"
          >
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-5">
              <r.icon size={30} className="text-accent" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-lg text-card mb-2">{r.title}</h3>
            <p className="font-body text-sm text-card/60 leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
