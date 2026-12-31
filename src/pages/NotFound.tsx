import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "@/components/home/home.css";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="hm hm-short">
      <Header />
      <main>
        <section className="hm-open">
          <h1>This page is not here.</h1>
          <div>
            <p>The link may be old, or the address may have a typing mistake.</p>
            <div className="hm-actions"><Link className="hm-button" to="/">Go to the home page</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
