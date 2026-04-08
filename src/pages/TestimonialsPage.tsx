import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const reviews = [
  {
    name: "Sarah M.",
    role: "NDIS Participant",
    text: "Sahara Care transformed my daily life. Their caregivers are patient, professional, and genuinely kind. I finally feel independent in my own home.",
    rating: 5,
  },
  {
    name: "James T.",
    role: "Family Carer",
    text: "As a carer for my mother, Sahara's respite services gave me the break I desperately needed — knowing Mum was in the best hands possible.",
    rating: 5,
  },
  {
    name: "Priya K.",
    role: "Support Coordinator",
    text: "Working alongside Sahara Care has been seamless. They truly put participants first and communicate proactively with the entire care team.",
    rating: 5,
  },
  {
    name: "Ahmed R.",
    role: "NDIS Participant",
    text: "The culturally sensitive approach makes all the difference. My support worker understands my cultural background and respects my preferences. That matters so much.",
    rating: 5,
  },
  {
    name: "Linda W.",
    role: "Parent & Carer",
    text: "My son has complex needs and Sahara Care's specialist team has been incredible. They take the time to understand his communication style and never rush anything.",
    rating: 5,
  },
  {
    name: "David P.",
    role: "NDIS Participant",
    text: "The life skills program has been life-changing. I can now cook my own meals, catch the bus independently, and manage my finances. I feel like a completely different person.",
    rating: 5,
  },
  {
    name: "Maria S.",
    role: "Family Member",
    text: "When we needed emergency respite care, Sahara Care responded within hours. The level of professionalism and care was outstanding — even on such short notice.",
    rating: 5,
  },
  {
    name: "Tom H.",
    role: "Support Coordinator",
    text: "I refer my participants to Sahara Care with complete confidence. Their reporting is thorough, their staff are well-trained, and they genuinely care about outcomes.",
    rating: 5,
  },
  {
    name: "Aisha B.",
    role: "NDIS Participant",
    text: "Community participation activities have helped me make real friends for the first time. I look forward to every outing and I've grown so much in confidence.",
    rating: 5,
  },
];

const TestimonialsPage = () => (
  <Layout>
    <PageHero
      title="Reviews & Testimonials"
      subtitle="Hear from the families, participants, and professionals who trust Sahara Care."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
    />

    <section className="py-20 md:py-28">
      <div className="container">
        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl border border-border p-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 mb-16"
        >
          <div className="text-center">
            <p className="font-heading text-4xl text-primary">4.9</p>
            <div className="flex gap-0.5 justify-center my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-sahara-gold text-sahara-gold" />
              ))}
            </div>
            <p className="font-body text-xs text-muted-foreground">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl text-primary">500+</p>
            <p className="font-body text-xs text-muted-foreground mt-1">Families Supported</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl text-primary">98%</p>
            <p className="font-body text-xs text-muted-foreground mt-1">Satisfaction Rate</p>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
            >
              <Quote size={24} className="text-primary/20 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-sahara-gold text-sahara-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-foreground leading-relaxed italic mb-6">
                "{r.text}"
              </p>
              <div>
                <p className="font-heading text-base text-foreground">{r.name}</p>
                <p className="font-body text-xs text-muted-foreground">{r.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default TestimonialsPage;
