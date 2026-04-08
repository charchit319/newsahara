import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { services } from "@/data/services";

const Services = () => (
  <Layout>
    <PageHero
      title="Our Services"
      subtitle="Comprehensive, NDIS-registered services designed around your unique goals and aspirations."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
    />

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-2xl border border-border p-8 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-sahara-teal-light flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                <s.icon size={28} className="text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl mb-3 text-foreground">{s.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{s.shortDesc}</p>
              <Link to={`/services/${s.slug}`}>
                <Button variant="ghost" className="text-primary hover:text-accent font-body font-semibold px-0 gap-2">
                  Learn More <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 md:py-28 sahara-gradient">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mb-8">
            Our team can help you identify the right supports for your goals. Book a free consultation today.
          </p>
          <Link to="/contact">
            <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8 py-6 text-base">
              Book a Free Consultation
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Services;
