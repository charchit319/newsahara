import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

const PageHero = ({ title, subtitle, breadcrumbs }: PageHeroProps) => (
  <section className="bg-sahara-deep pt-28 pb-16 md:pt-36 md:pb-20">
    <div className="container">
      {breadcrumbs && (
        <nav className="flex items-center gap-1.5 text-sm font-body text-card/50 mb-6">
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={14} />}
              {b.href ? (
                <Link to={b.href} className="hover:text-accent transition-colors">
                  {b.label}
                </Link>
              ) : (
                <span className="text-card/80">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-card mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-lg text-card/70 max-w-2xl">{subtitle}</p>
        )}
      </motion.div>
    </div>
  </section>
);

export default PageHero;
