import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Bot, PiggyBank, Target, Workflow } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";
import { CALENDLY_URL } from "@/lib/site";

const solutionLinks = [
  { label: "AI Workflow Automation", href: "/#ai-workflow-automation", icon: Bot },
  { label: "Demand Generation", href: "/solutions/demand-generation", icon: Target },
  { label: "Marketing & Sales Cost Optimization", href: "/#cost-optimization", icon: PiggyBank },
  { label: "Process Streamlining", href: "/#process-streamlining", icon: Workflow },
];

const navLinks = [
  { label: "Explore Solutions", href: "/#solutions", dropdown: true },
  { label: "For IT Firms", href: "/it-firms" },
  { label: "What We Solve", href: "/#execution" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Case Studies", href: "/case-studies" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const sectionId = href.replace("/#", "");
      if (location.pathname === "/") {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled || mobileOpen ? "bg-background border-border" : "border-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center min-h-11"
          aria-label="iResolve Global home"
        >
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 whitespace-nowrap">
          {navLinks.map((l) => {
            if (l.dropdown) {
              return (
                <div
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => setSolutionsOpen(true)}
                  onMouseLeave={() => setSolutionsOpen(false)}
                >
                  <button
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 h-16"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(l.href);
                    }}
                  >
                    {l.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${solutionsOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {solutionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-72 whitespace-normal bg-card rounded-xl border border-border shadow-xl overflow-hidden"
                      >
                        {solutionLinks.map((s) => (
                          <Link
                            key={s.href}
                            to={s.href}
                            className="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                            onClick={() => setSolutionsOpen(false)}
                          >
                            <s.icon className="w-4 h-4 shrink-0 text-primary" />
                            {s.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (l.href.startsWith("/") && !l.href.startsWith("/#")) {
              return (
                <Link
                  key={l.href}
                  to={l.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </Link>
              );
            }

            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  if (l.href.startsWith("/#") && location.pathname === "/") {
                    e.preventDefault();
                    handleNavClick(l.href);
                  }
                }}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            );
          })}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-0.5"
          >
            Book a Call
          </a>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-foreground w-11 h-11 -mr-2.5 flex items-center justify-center"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden absolute left-0 right-0 top-full bg-background border-b border-border overflow-hidden"
          >
            <div className="w-full py-4 px-6 flex flex-col gap-1">
              {navLinks.map((l) => {
                if (l.dropdown) {
                  return (
                    <div key={l.href}>
                      <button
                        aria-expanded={mobileSolutionsOpen}
                        onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                        className="flex items-center justify-between w-full min-h-11 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {l.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileSolutionsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 flex flex-col gap-1"
                          >
                            {solutionLinks.map((s) => (
                              <Link
                                key={s.href}
                                to={s.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 min-h-11 text-base text-muted-foreground hover:text-primary transition-colors"
                              >
                                <s.icon className="w-4 h-4 shrink-0 text-primary" />
                                {s.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (l.href.startsWith("/") && !l.href.startsWith("/#")) {
                  return (
                    <Link
                      key={l.href}
                      to={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center min-h-11 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                      {l.label}
                    </Link>
                  );
                }

                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      if (l.href.startsWith("/#") && location.pathname === "/") {
                        e.preventDefault();
                        handleNavClick(l.href);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className="flex items-center min-h-11 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                );
              })}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-base text-center mt-2 min-h-11"
              >
                Book a Call
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
