import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Our Team", href: "/team" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Home Care", href: "/services/home-care" },
      { label: "Community Participation", href: "/services/community-participation" },
      { label: "Support Coordination", href: "/services/support-coordination" },
      { label: "Life Skills Development", href: "/services/life-skills-development" },
      { label: "Respite Care", href: "/services/respite-care" },
      { label: "Specialist Disability", href: "/services/specialist-disability" },
    ],
  },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "bg-card/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-heading text-lg">S</span>
          </div>
          <span className="font-heading text-xl md:text-2xl text-foreground">
            Sahara <span className="text-primary">Care</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((l) =>
            l.children ? (
              <div
                key={l.href}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(l.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={l.href}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    location.pathname.startsWith(l.href) && l.href !== "/"
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {l.label}
                  <ChevronDown size={14} className={`transition-transform ${openDropdown === l.label ? "rotate-180" : ""}`} />
                </Link>
                {openDropdown === l.label && (
                  <div className="absolute top-full left-0 pt-2 z-50">
                    <div className="bg-card rounded-xl border border-border shadow-xl py-2 min-w-[220px]">
                      {l.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`block px-4 py-2.5 text-sm font-body transition-colors ${
                            location.pathname === child.href
                              ? "text-primary bg-primary/5"
                              : "text-muted-foreground hover:text-primary hover:bg-muted"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === l.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:1300000000" className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <Phone size={16} /> 1300 000 000
          </a>
          <Link to="/contact">
            <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-6">
              Book a Consultation
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card/98 backdrop-blur-lg border-t border-border animate-fade-in-up max-h-[80vh] overflow-y-auto">
          <nav className="container py-6 flex flex-col gap-1">
            {navLinks.map((l) =>
              l.children ? (
                <div key={l.href}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === l.label ? null : l.label)}
                    className="w-full flex items-center justify-between py-3 text-base font-medium text-foreground"
                  >
                    {l.label}
                    <ChevronDown size={16} className={`transition-transform ${openDropdown === l.label ? "rotate-180" : ""}`} />
                  </button>
                  {openDropdown === l.label && (
                    <div className="pl-4 pb-2 space-y-1">
                      {l.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={l.href}
                  to={l.href}
                  className="py-3 text-base font-medium text-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </Link>
              )
            )}
            <Link to="/contact" className="mt-3">
              <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold w-full">
                Book a Consultation
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
