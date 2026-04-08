import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "NDIS Participant",
    text: "Sahara Care transformed my daily life. Their caregivers are patient, professional, and genuinely kind. I finally feel independent in my own home.",
  },
  {
    name: "James T.",
    role: "Family Carer",
    text: "As a carer for my mother, Sahara's respite services gave me the break I desperately needed — knowing Mum was in the best hands possible.",
  },
  {
    name: "Priya K.",
    role: "Support Coordinator",
    text: "Working alongside Sahara Care has been seamless. They truly put participants first and communicate proactively with the entire care team.",
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container max-w-3xl text-center">
        <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">
          Testimonials
        </span>
        <h2 className="font-heading text-3xl md:text-4xl mt-3 mb-12 text-foreground">
          What Our Community Says
        </h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-2xl border border-border p-10 md:p-14 shadow-lg"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-sahara-gold text-sahara-gold" />
                ))}
              </div>
              <p className="font-body text-lg md:text-xl text-foreground leading-relaxed italic mb-8">
                "{t.text}"
              </p>
              <p className="font-heading text-lg text-foreground">{t.name}</p>
              <p className="font-body text-sm text-muted-foreground">{t.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-muted-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === idx ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
