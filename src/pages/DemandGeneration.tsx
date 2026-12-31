import CallBlock from "@/components/CallBlock";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import { CALENDLY_URL } from "@/lib/site";
import "@/components/home/home.css";

const steps = [
  { title: "Choose", text: "Our Intelligence Platform finds the companies that fit and puts the most promising ones first." },
  { title: "Write", text: "We write messages that fit your buyers and the problem you solve for them." },
  { title: "Reach", text: "Campaigns run by email, LinkedIn, paid ads and content." },
  { title: "Book", text: "Interested people get a follow-up and a simple way to book a meeting with you." },
  { title: "Measure", text: "A dashboard shows opens, replies and meetings for every channel." },
];

const DemandGeneration = () => (
  <div className="hm">
    <PageMeta
      title="Demand Generation | iResolve Global"
      description="Our Intelligence Platform finds and prioritizes the right accounts, then campaigns turn them into booked meetings."
      path="/solutions/demand-generation"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>Meetings with the right buyers</h1>
        <div>
          <p>Our Intelligence Platform shows which companies to contact first. Then our campaigns turn them into booked meetings.</p>
          <div className="hm-actions">
            <a className="hm-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
          </div>
        </div>
      </section>
      <section className="hm-work" aria-labelledby="steps-title">
        <h2 id="steps-title">From a company name to a meeting</h2>
        <ul>
          {steps.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><div><p>{s.text}</p></div></li>
          ))}
        </ul>
      </section>
      <section className="hm-proof" data-tone="dark" aria-labelledby="result-title">
        <h2 id="result-title"><span className="hm-number">3×</span> the sales pipeline, for a B2B software company</h2>
      </section>
      <CallBlock title="Who do you want to meet?" />
    </main>
    <Footer />
  </div>
);

export default DemandGeneration;
