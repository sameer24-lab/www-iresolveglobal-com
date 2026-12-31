import { Link } from "react-router-dom";
import CallBlock from "@/components/CallBlock";
import ClientList from "@/components/ClientList";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import "@/components/home/home.css";

const CaseStudies = () => (
  <div className="hm">
    <PageMeta
      title="Case Studies | iResolve Global"
      description="See what iResolve Global did for its clients and what changed."
      path="/case-studies"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>What we did, and what changed</h1>
      </section>
      <section className="hm-proof" data-tone="dark" aria-labelledby="saas-title">
        <h2 id="saas-title"><span className="hm-number">3×</span> the sales pipeline, for a B2B software company</h2>
        <div className="hm-proof-text">
          <p>The startup had an uneven flow of leads. Its sales team had time to sell, but not enough pipeline to work on.</p>
          <p>We set up contact by email, LinkedIn and phone, with a CRM pipeline to match.</p>
        </div>
      </section>
      <section className="hm-terms" aria-labelledby="agent-title">
        <h2 id="agent-title">An AI agent that ranks sales accounts</h2>
        <div>
          <p>Our founder built it for a multinational IT consulting firm. It scores accounts by buying intent, explains why and drafts outreach.</p>
          <p>This story shows how it works, not sales results.</p>
          <Link to="/case-studies/account-intent-agent">Read how it was built</Link>
        </div>
      </section>
      <section className="hm-plain"><ClientList /></section>
      <CallBlock title="Your process could be next." />
    </main>
    <Footer />
  </div>
);

export default CaseStudies;
