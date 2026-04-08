import { motion } from "framer-motion";
import { Heart, Target, Eye, Users } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const values = [
  { icon: Heart, title: "Compassion", desc: "Every interaction is guided by genuine empathy and care for the people we serve." },
  { icon: Target, title: "Excellence", desc: "We hold ourselves to the highest standards of quality, safety, and professionalism." },
  { icon: Eye, title: "Transparency", desc: "Open, honest communication with participants, families, and partners at all times." },
  { icon: Users, title: "Inclusion", desc: "Celebrating diversity and ensuring everyone feels valued, respected, and heard." },
];

const milestones = [
  { year: "2015", event: "Sahara Care founded in Western Sydney" },
  { year: "2017", event: "Achieved full NDIS registration" },
  { year: "2019", event: "Expanded to South-West Sydney region" },
  { year: "2021", event: "Reached 300+ active participants" },
  { year: "2023", event: "Launched Specialist Disability Accommodation services" },
  { year: "2025", event: "500+ families supported across Greater Sydney" },
];

const About = () => (
  <Layout>
    <PageHero
      title="About Sahara Care"
      subtitle="Built on trust, dignity, and a deep commitment to empowering people to live their best lives."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
    />

    {/* Story */}
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">Our Story</span>
            <h2 className="font-heading text-3xl md:text-4xl mt-3 mb-6 text-foreground">
              Born from Lived Experience
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Sahara Care was founded in 2015 by Dr. Amara Osei, a registered nurse and social worker who spent years witnessing the gaps in disability and aged care services — particularly for culturally diverse communities.
              </p>
              <p>
                Having cared for her own family members with disabilities, Amara understood the frustration of navigating complex systems and the importance of culturally sensitive, person-centred support. She founded Sahara Care with a simple vision: care that feels like family.
              </p>
              <p>
                Today, Sahara Care is a trusted NDIS-registered provider supporting over 500 families across Greater Sydney. Our diverse team of caregivers, coordinators, and allied health professionals share a common purpose — empowering people to live with dignity, independence, and joy.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=500&fit=crop"
              alt="Team members collaborating"
              className="rounded-2xl shadow-xl w-full object-cover h-[400px] lg:h-[480px]"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary rounded-2xl p-6 shadow-lg">
              <p className="font-heading text-3xl text-primary-foreground">10+</p>
              <p className="font-body text-sm text-primary-foreground/80">Years of Service</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 md:py-28 bg-sahara-teal-light">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-10 border border-border"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Target size={28} className="text-primary" />
            </div>
            <h3 className="font-heading text-2xl text-foreground mb-4">Our Mission</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              To deliver exceptional, culturally responsive disability and aged care services that empower individuals to achieve their goals, maintain their independence, and participate fully in their communities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-card rounded-2xl p-10 border border-border"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <Eye size={28} className="text-accent" />
            </div>
            <h3 className="font-heading text-2xl text-foreground mb-4">Our Vision</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              A world where every person, regardless of ability or background, has equal access to compassionate, high-quality care and the opportunity to live a fulfilling, self-determined life.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">What Drives Us</span>
          <h2 className="font-heading text-3xl md:text-4xl mt-3 text-foreground">Our Core Values</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-sahara-teal-light flex items-center justify-center mx-auto mb-5">
                <v.icon size={30} className="text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl text-foreground mb-2">{v.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 md:py-28 bg-sahara-deep">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">Our Journey</span>
          <h2 className="font-heading text-3xl md:text-4xl mt-3 text-card">Key Milestones</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-card/20" />
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative pl-16 pb-10 last:pb-0"
            >
              <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-accent border-4 border-sahara-deep" />
              <span className="font-heading text-lg text-accent">{m.year}</span>
              <p className="font-body text-card/80 mt-1">{m.event}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
