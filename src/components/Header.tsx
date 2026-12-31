import { useEffect, useRef, useState } from "react";
import mark from "@/assets/logo-mark.png";
import { Link, useLocation } from "react-router-dom";
import { CALENDLY_URL } from "@/lib/site";

const links = [
  { label: "What we build", href: "/#solutions" },
  { label: "For IT firms", href: "/it-firms" },
  { label: "Why us", href: "/why-choose-us" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [dark, setDark] = useState(pathname === "/");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setDark([...document.querySelectorAll('[data-tone="dark"]')].some((el) => {
        const box = el.getBoundingClientRect();
        return box.top <= 36 && box.bottom > 36;
      }));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="hm-header" data-dark={dark || undefined} data-open={open || undefined}>
      <Link to="/" className="hm-logo" onClick={() => { setOpen(false); window.scrollTo({ top: 0 }); }}>
        <img src={mark} alt="" width={143} height={160} />
        iResolve Global
      </Link>
      <button ref={toggle} type="button" className="hm-menu-button" aria-expanded={open} aria-controls="hm-menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="hm-menu" aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} to={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <a className="hm-nav-call" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
      </nav>
    </header>
  );
};

export default Header;
