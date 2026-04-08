import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { services } from "@/data/services";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <Layout>
      <PageHero
        title={service.title}
        subtitle={service.heroDesc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-6">
                  About This Service
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-10">
                  {service.details}
                </p>

                <h3 className="font-heading text-xl text-foreground mb-6">What's Included</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="text-primary" />
                      </div>
                      <span className="font-body text-sm text-muted-foreground">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-sahara-teal-light rounded-2xl p-8 md:p-10">
                  <h3 className="font-heading text-xl text-foreground mb-3">Ready to Get Started?</h3>
                  <p className="font-body text-muted-foreground mb-6">
                    Book a free consultation to discuss how our {service.title.toLowerCase()} service can support your goals.
                  </p>
                  <Link to="/contact">
                    <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8">
                      Book a Consultation <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-card rounded-2xl border border-border p-8 sticky top-28"
              >
                <h3 className="font-heading text-lg text-foreground mb-6">Other Services</h3>
                <div className="space-y-4">
                  {otherServices.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-sahara-teal-light flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                        <s.icon size={20} className="text-primary" strokeWidth={1.5} />
                      </div>
                      <span className="font-body text-sm text-muted-foreground group-hover:text-primary transition-colors">
                        {s.title}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="border-t border-border mt-6 pt-6">
                  <p className="font-body text-sm text-muted-foreground mb-3">Need help choosing?</p>
                  <Link to="/contact">
                    <Button variant="outline" className="w-full rounded-full font-body font-semibold">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
