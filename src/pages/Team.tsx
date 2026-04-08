import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { teamMembers } from "@/data/team";

const Team = () => (
  <Layout>
    <PageHero
      title="Meet Our Team"
      subtitle="Dedicated professionals who bring expertise, compassion, and cultural awareness to every interaction."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
    />

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl text-foreground">{member.name}</h3>
                <p className="font-body text-sm text-accent font-semibold mb-3">{member.role}</p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.qualifications.map((q) => (
                    <Badge key={q} variant="secondary" className="font-body text-xs">
                      {q}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Join the team CTA */}
    <section className="py-20 md:py-28 bg-sahara-teal-light">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">Careers</span>
          <h2 className="font-heading text-3xl md:text-4xl mt-3 text-foreground mb-4">
            Join the Sahara Care Family
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mb-8">
            We're always looking for passionate, qualified individuals who want to make a difference in people's lives. Check our open positions or send us your resume.
          </p>
          <a href="mailto:careers@saharacare.com.au">
            <button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold px-8 py-3 transition-colors">
              View Open Positions
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Team;
