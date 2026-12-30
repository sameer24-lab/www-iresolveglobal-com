import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { UMAMI_WEBSITE_ID } from "@/lib/site";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center min-h-11" aria-label="iResolve Global home">
          <Logo />
        </Link>
        <div className="flex flex-wrap justify-center gap-x-6 text-sm text-muted-foreground">
          <Link to="/about" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">About</Link>
          <a href="/#solutions" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">Solutions</a>
          <Link to="/it-firms" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">For IT Firms</Link>
          <Link to="/case-studies" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">Case Studies</Link>
          <Link to="/blog" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">Blog</Link>
          <Link to="/careers" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">Careers</Link>
          <Link to="/#contact" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">Contact</Link>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} iResolve Global. All rights reserved.
          {UMAMI_WEBSITE_ID && (
            <>
              {" "}We count visits with{" "}
              <a href="https://umami.is/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Umami</a>, without cookies.
            </>
          )}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
