import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, FileText, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { faqItems } from "@/data/faq";

const categories = [...new Set(faqItems.map((f) => f.category))];

const resources = [
  { icon: FileText, title: "NDIS Participant Handbook", desc: "Everything you need to know about your NDIS plan." },
  { icon: BookOpen, title: "Service Agreement Template", desc: "Download our standard service agreement document." },
  { icon: Download, title: "Care Plan Guide", desc: "A step-by-step guide to creating your care plan." },
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = activeCategory === "All" ? faqItems : faqItems.filter((f) => f.category === activeCategory);

  return (
    <Layout>
      <PageHero
        title="FAQ & Resources"
        subtitle="Find answers to common questions and access helpful resources for participants, carers, and families."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* FAQ */}
            <div className="lg:col-span-2">
              {/* Category filter */}
              <div className="flex flex-wrap gap-2 mb-10">
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-colors ${
                    activeCategory === "All"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveCategory(c)}
                    className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-colors ${
                      activeCategory === c
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-primary/10"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filtered.map((faq, i) => {
                  const globalIdx = faqItems.indexOf(faq);
                  const isOpen = openIdx === globalIdx;
                  return (
                    <motion.div
                      key={globalIdx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="bg-card rounded-xl border border-border overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenIdx(isOpen ? null : globalIdx)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <span className="font-body font-medium text-foreground pr-4">{faq.question}</span>
                        <ChevronDown
                          size={20}
                          className={`text-muted-foreground shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="font-body text-sm text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar: Resources */}
            <div>
              <div className="bg-card rounded-2xl border border-border p-8 sticky top-28">
                <h3 className="font-heading text-lg text-foreground mb-6">Helpful Resources</h3>
                <div className="space-y-5">
                  {resources.map((r) => (
                    <div key={r.title} className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-sahara-teal-light flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                        <r.icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-body text-sm font-medium text-foreground group-hover:text-primary transition-colors">{r.title}</p>
                        <p className="font-body text-xs text-muted-foreground">{r.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border mt-6 pt-6">
                  <p className="font-body text-sm text-muted-foreground mb-3">Can't find what you need?</p>
                  <a href="/contact">
                    <Button variant="outline" className="w-full rounded-full font-body font-semibold">
                      Contact Us
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
