import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-sahara-deep pt-16 pb-8">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading text-base">S</span>
            </div>
            <span className="font-heading text-xl text-card">
              Sahara <span className="text-accent">Care</span>
            </span>
          </Link>
          <p className="font-body text-sm text-card/60 leading-relaxed max-w-xs">
            Premium disability and aged care services built on trust, dignity, and genuine human connection.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-base text-card mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Our Team", href: "/team" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="font-body text-sm text-card/60 hover:text-accent transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-heading text-base text-card mb-4">Resources</h4>
          <ul className="space-y-2">
            {[
              { label: "Blog & News", href: "/blog" },
              { label: "FAQ", href: "/faq" },
              { label: "Testimonials", href: "/testimonials" },
            ].map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="font-body text-sm text-card/60 hover:text-accent transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-base text-card mb-4">Get in Touch</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 font-body text-sm text-card/60">
              <Phone size={16} className="text-accent shrink-0" /> 1300 000 000
            </li>
            <li className="flex items-center gap-3 font-body text-sm text-card/60">
              <Mail size={16} className="text-accent shrink-0" /> hello@saharacare.com.au
            </li>
            <li className="flex items-start gap-3 font-body text-sm text-card/60">
              <MapPin size={16} className="text-accent shrink-0 mt-0.5" /> Sydney, NSW Australia
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-card/10 pt-6 text-center">
        <p className="font-body text-xs text-card/40">
          © {new Date().getFullYear()} Sahara Care. All rights reserved. NDIS Registered Provider.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
