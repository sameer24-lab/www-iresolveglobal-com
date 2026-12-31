import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import ClientList from "@/components/ClientList";
import ContactPanel from "@/components/ContactPanel";
import GlobeStage from "@/components/home/GlobeStage";
import TryIt from "@/components/home/TryIt";
import { CALENDLY_URL, EMAIL, WHATSAPP_URL } from "@/lib/site";
import "@/components/home/home.css";

const work = [
  {
    id: "ai-workflow-automation",
    title: "Repetitive work",
    text: "AI agents move data, follow up and finish tasks with several steps, across the tools you already use.",
    link: { to: "/it-firms", label: "See the follow-up automation" },
  },
  {
    id: "demand-generation",
    title: "Finding buyers",
    text: "Our Intelligence Platform shows which companies to contact first. Then we run the campaigns by email, LinkedIn, ads and content.",
    link: { to: "/solutions/demand-generation", label: "See demand generation" },
  },
  {
    id: "cost-optimization",
    title: "Wasted budget",
    text: "We check where your marketing and sales money goes, cut what isn't working and combine tools that do the same job.",
    link: { to: "/#contact", label: "Ask about your costs" },
  },
  {
    id: "process-streamlining",
    title: "Too many handoffs",
    text: "We map how work really gets done, remove the bottlenecks and leave your team with a simpler process.",
    link: { to: "/#contact", label: "Describe your process" },
  },
];

const weeks = [
  { when: "Week 1", title: "We look", text: "We find where work gets stuck and agree on the first automation, in writing." },
  { when: "Week 2", title: "We build", text: "We connect your tools, build the automation and test it with you." },
  { when: "Week 3 onward", title: "It runs", text: "It goes live after testing. We check the results and improve what needs work." },
];

const posts = [
  { title: "What to write when a proposal goes quiet", href: "/blog/when-a-proposal-goes-quiet" },
  { title: "Which task should a small company automate first?", href: "/blog/what-to-automate-first" },
  { title: "Which accounts should sales call first?", href: "/blog/which-accounts-to-call-first" },
];

const Index = () => (
  <div className="hm">
    <PageMeta
      title="iResolve Global | AI automation for any business"
      description="iResolve Global builds AI automation that drafts replies, follows up on open quotes and takes over repetitive work, inside the tools you already use."
      path="/"
    />
    <Header />
    <main>
      <GlobeStage />
      <TryIt />

      <section id="solutions" className="hm-work" aria-labelledby="work-title">
        <h2 id="work-title">What we take off your desk</h2>
        <ul>
          {work.map((w) => (
            <li key={w.id} id={w.id}>
              <h3>{w.title}</h3>
              <div>
                <p>{w.text}</p>
                <Link to={w.link.to}>{w.link.label}</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="hm-weeks" aria-labelledby="weeks-title">
        <h2 id="weeks-title">From first call to working automation in weeks</h2>
        <ol>
          {weeks.map((w) => (
            <li key={w.when}>
              <span>{w.when}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hm-proof" data-tone="dark" aria-labelledby="proof-title">
        <h2 id="proof-title"><span className="hm-number">3×</span> the sales pipeline, for a B2B software company</h2>
        <div className="hm-proof-text">
          <p>Its sales team had time to sell, but too few leads. We set up contact by email, LinkedIn and phone, and a CRM to keep track.</p>
          <Link to="/case-studies">Read the case studies</Link>
        </div>
        <ClientList />
      </section>

      <section id="execution" className="hm-terms" aria-labelledby="terms-title">
        <h2 id="terms-title">You talk to the person who builds it.</h2>
        <div>
          <p>The founder takes your first call, plans the work and builds it. No account manager in between, and no report instead of a result.</p>
          <p>You know the work, the price and how we measure success before we start. There is no long contract.</p>
          <Link to="/why-choose-us">See if we are the right fit</Link>
        </div>
      </section>

      <section className="hm-posts" aria-labelledby="posts-title">
        <h2 id="posts-title">Try it without us first</h2>
        <ul>
          {posts.map((p) => <li key={p.href}><Link to={p.href}>{p.title}</Link></li>)}
        </ul>
      </section>

      <section id="contact" className="hm-contact" data-tone="dark" aria-labelledby="contact-title">
        <div className="hm-contact-side">
          <h2 id="contact-title">What keeps waiting on your desk?</h2>
          <p>Tell us in a few lines. We reply within 1 working day.</p>
          <ul>
            <li><a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free 30-minute call</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        <div className="hm-form"><ContactPanel calendarColours="background_color=0b0b0c&text_color=f5f5f6&primary_color=f5f5f6" /></div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Index;
