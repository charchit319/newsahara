import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "1300 000 000", href: "tel:1300000000" },
  { icon: Mail, label: "Email", value: "hello@saharacare.com.au", href: "mailto:hello@saharacare.com.au" },
  { icon: MapPin, label: "Address", value: "Level 3, 123 George St, Sydney NSW 2000" },
  { icon: Clock, label: "Hours", value: "Mon–Fri: 8am–6pm | Sat: 9am–1pm" },
];

const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("contact_submissions").insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      service: form.service || null,
      message: form.message,
    });

    if (error) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
      setLoading(false);
      return;
    }

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
    setLoading(false);
  };

  return (
    <Layout>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out for a free consultation or to learn more about our services."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-heading text-2xl text-foreground mb-2">Send Us a Message</h2>
              <p className="font-body text-muted-foreground mb-8">Fill out the form below and our team will respond within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                    <Input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-1.5 block">Email Address *</label>
                    <Input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                    <Input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="04XX XXX XXX"
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-1.5 block">Service of Interest</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 font-body"
                    >
                      <option value="">Select a service</option>
                      <option value="home-care">Home Care</option>
                      <option value="community-participation">Community Participation</option>
                      <option value="support-coordination">Support Coordination</option>
                      <option value="life-skills">Life Skills Development</option>
                      <option value="respite-care">Respite Care</option>
                      <option value="specialist-disability">Specialist Disability</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-1.5 block">Message *</label>
                  <Textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your needs, goals, or any questions you have..."
                    rows={6}
                    className="rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8 py-6 text-base"
                >
                  {loading ? "Sending..." : "Send Message"} <Send size={16} className="ml-2" />
                </Button>
              </form>
            </motion.div>

            {/* Contact info sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-card rounded-2xl border border-border p-8 sticky top-28">
                <h3 className="font-heading text-lg text-foreground mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sahara-teal-light flex items-center justify-center shrink-0">
                        <c.icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-body text-xs text-muted-foreground uppercase tracking-wide">{c.label}</p>
                        {c.href ? (
                          <a href={c.href} className="font-body text-sm text-foreground hover:text-primary transition-colors">
                            {c.value}
                          </a>
                        ) : (
                          <p className="font-body text-sm text-foreground">{c.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="mt-8 rounded-xl overflow-hidden bg-muted aspect-[4/3] flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-muted-foreground mx-auto mb-2" />
                    <p className="font-body text-sm text-muted-foreground">Sydney, NSW Australia</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Book consultation CTA */}
      <section className="py-16 bg-sahara-deep">
        <div className="container text-center">
          <h2 className="font-heading text-2xl md:text-3xl text-card mb-3">
            Prefer to Talk?
          </h2>
          <p className="font-body text-card/70 mb-6">
            Call us directly for an obligation-free chat about your care needs.
          </p>
          <a href="tel:1300000000">
            <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-8 py-6 text-base">
              <Phone size={18} className="mr-2" /> Call 1300 000 000
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
