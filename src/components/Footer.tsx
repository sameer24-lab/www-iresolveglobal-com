import mark from "@/assets/logo-mark.png";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="hm-footer" data-tone="dark">
    <p className="hm-logo"><img src={mark} alt="" width={143} height={160} />iResolve Global</p>
    <p>iResolve Global builds AI automation for any business, from Pune, India.</p>
    <nav aria-label="Footer">
      <Link to="/about">About</Link>
      <Link to="/it-firms">For IT firms</Link>
      <Link to="/case-studies">Case studies</Link>
      <Link to="/blog">Blog</Link>
      <Link to="/careers">Careers</Link>
      <Link to="/#contact">Contact</Link>
    </nav>
    <p>
      © {new Date().getFullYear()} iResolve Global. We count visits with{" "}
      <a href="https://umami.is/privacy" target="_blank" rel="noopener noreferrer">Umami</a>, without cookies.
    </p>
  </footer>
);

export default Footer;
