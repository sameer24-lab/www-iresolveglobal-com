import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallBlock from "@/components/CallBlock";
import PageMeta from "@/components/PageMeta";
import ClientList from "@/components/ClientList";
import { CALENDLY_URL } from "@/lib/site";
import "@/components/home/home.css";

const agreed = [
  { label: "The work", text: "What we will build, and what is not included" },
  { label: "The price", text: "The amount you pay for that work" },
  { label: "The measure", text: "How we will both know if it worked" },
  { label: "The data", text: "What the system may read and use" },
];

const reasons = [
  {
    title: "You work directly with the founder",
    text: "The person on your first call also plans and builds the work. You explain your business once, and your questions go straight to the person who can answer them.",
  },
  {
    title: "We build it, not just recommend it",
    text: "You get a working automation, tested before your team depends on it. We don't stop at a report and leave you to find someone to build it.",
  },
  {
    title: "It fits the tools you already use",
    text: "We start with your current inbox, CRM or spreadsheet. If you need another tool, we tell you why and what it costs before you decide.",
  },
  {
    title: "A person stays in control",
    text: "When AI writes a message to your customer, someone on your team approves it before it goes out. You also get an off switch.",
  },
  {
    title: "You can start small",
    text: "Begin with one workflow and see how it does. There is no long contract, so you continue only if it helps.",
  },
];

const options = [
  {
    title: "Build it yourself",
    good: "You have someone with the skills and the time, and you want to keep the knowledge in-house.",
    think: "Client work often comes first, so internal projects can wait for months.",
  },
  {
    title: "Hire a consultant to advise",
    good: "You need a wide review of the business, or an outside opinion before a big decision.",
    think: "Ask who will build the plan, and what that will cost.",
  },
  {
    title: "Work with iResolve Global",
    good: "You know which repetitive task is costing you time, and you want it automated soon.",
    think: "We are a small, founder-led company. We take on work we can finish well.",
  },
];

const notFit = [
  "You need a large team working at your office",
  "You want AI to message customers with nobody checking",
  "You need a promise of a certain number of leads or sales",
  "Nobody on your side has time to give access and feedback",
];

const WhyChooseUs = () => (
  <div className="hm">
    <PageMeta
      title="Why Choose Us | iResolve Global"
      description="Work directly with the founder who builds your automation. The work, price and success measure are agreed in writing first, with no long contract."
      path="/why-choose-us"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>The person you talk to is the person who builds it.</h1>
        <div>
          <p>We automate the repetitive work that slows down IT firms and small organizations. You deal with the founder from the first call to launch.</p>
          <div className="hm-actions">
            <a className="hm-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
            <Link className="hm-quiet" to="/case-studies">See our work</Link>
          </div>
        </div>
      </section>

      <section className="hm-flow" data-tone="dark">
        <h2>Agreed in writing before we start</h2>
        <dl>
          {agreed.map((a) => (
            <div key={a.label}><dt>{a.label}</dt><dd>{a.text}</dd></div>
          ))}
        </dl>
      </section>

      <section className="hm-work">
        <h2>What you can expect from us</h2>
        <ul>
          {reasons.map((r) => (
            <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>
          ))}
        </ul>
      </section>

      <section className="hm-compare">
        <h2>Three ways to get it done</h2>
        <p>We are not the best choice for everyone. This may help you decide.</p>
        <div className="hm-compare-table">
          <table>
            <thead>
              <tr><td /><th scope="col">Good choice when</th><th scope="col">Think about</th></tr>
            </thead>
            <tbody>
              {options.map((o) => (
                <tr key={o.title}><th scope="row">{o.title}</th><td>{o.good}</td><td>{o.think}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="hm-price">
        <h2>When we are not the right fit</h2>
        <div className="hm-wide">
          <ul>{notFit.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="hm-proof" data-tone="dark">
        <h2><span className="hm-number">3×</span> the sales pipeline, for a SaaS company</h2>
        <div className="hm-proof-text">
          <p>It grew after we set up its outreach and CRM.</p>
          <Link to="/case-studies">See the SaaS case study</Link>
          <p>Our founder also built an AI agent for a multinational IT consulting firm. It scores sales accounts and explains each score.</p>
          <Link to="/case-studies/account-intent-agent">Read how it was built</Link>
        </div>
        <ClientList />
      </section>

      <CallBlock
        title="Tell us about one task you want to stop doing by hand"
        text="In a free 30-minute call, we'll look at how it works today and tell you if automating it makes sense. No pitch, just a real conversation."
      />
    </main>
    <Footer />
  </div>
);

export default WhyChooseUs;
