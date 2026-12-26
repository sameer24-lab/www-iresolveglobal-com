import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageMeta from "@/components/PageMeta";
import ClientList from "@/components/ClientList";
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/site";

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
    ours: true,
  },
];

const notFit = [
  "You need a large team working at your office",
  "You want AI to message customers with nobody checking",
  "You need a promise of a certain number of leads or sales",
  "Nobody on your side has time to give access and feedback",
];

const mainButton =
  "inline-flex items-center justify-center px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const secondButton =
  "inline-flex items-center justify-center px-6 py-4 rounded-lg border border-border bg-card/60 font-bold hover:border-primary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const textLink = "inline-flex items-center min-h-11 font-semibold text-accent hover:underline";

const WhyChooseUs = () => (
  <div className="min-h-screen bg-background">
    <PageMeta
      title="Why Choose Us | iResolve Global"
      description="Work directly with the founder who builds your automation. The work, price and success measure are agreed in writing first, with no long contract."
      path="/why-choose-us"
    />
    <Header />
    <main>
      <section className="pt-28 md:pt-36 pb-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[1.08fr_.92fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-accent mb-5">Why choose iResolve Global</p>
            <h1 className="font-heading text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight mb-6 text-balance">
              The person you talk to is the person who builds it.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-9">
              We automate the repetitive work that slows down IT firms and small organizations. You deal with the founder from the first call to launch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={mainButton}>
                Book Free Strategy Call
              </a>
              <Link to="/case-studies" className={secondButton}>See Our Work</Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <h2 className="font-semibold px-5 py-4 border-b border-border">Agreed in writing before we start</h2>
            <dl className="divide-y divide-border">
              {agreed.map((item) => (
                <div key={item.label} className="px-5 py-4 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="font-semibold">{item.label}</dt>
                  <dd className="text-muted-foreground">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">What you can expect from us</h2>
          <div className="divide-y divide-border">
            {reasons.map((r) => (
              <div key={r.title} className="py-6 first:pt-0 last:pb-0">
                <h3 className="font-heading text-xl font-bold mb-2">{r.title}</h3>
                <p className="text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Three ways to get it done</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-10">We are not the best choice for everyone. This may help you decide.</p>
          <div className="grid lg:grid-cols-3 gap-5">
            {options.map((o) => (
              <div key={o.title} className={`rounded-xl border bg-card p-6 ${o.ours ? "border-primary" : "border-border"}`}>
                <h3 className="font-heading text-xl font-bold mb-5">{o.title}</h3>
                <p className="font-semibold mb-1">Good choice when</p>
                <p className="text-muted-foreground mb-5">{o.good}</p>
                <p className="font-semibold mb-1">Think about</p>
                <p className="text-muted-foreground">{o.think}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Work you can look at</h2>
            <p className="text-muted-foreground mb-2">
              A SaaS company grew its sales pipeline 3× after we set up its outreach and CRM.
            </p>
            <Link to="/case-studies" className={textLink}>See the SaaS case study</Link>
            <p className="text-muted-foreground mt-5 mb-2">
              Our founder built an AI agent for a multinational IT consulting firm. It scores sales accounts and explains each score.
            </p>
            <Link to="/case-studies/account-intent-agent" className={textLink}>Read how it was built</Link>
          </div>
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">When we are not the right fit</h2>
            <ul className="list-disc pl-5 space-y-3 text-muted-foreground marker:text-primary">
              {notFit.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <ClientList />

      <section className="py-20 bg-card border-t border-border text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Tell us about one task you want to stop doing by hand</h2>
          <p className="text-lg text-muted-foreground mb-9">
            In a free 30-minute call, we'll look at how it works today and tell you if automating it makes sense. No pitch, just a real conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={mainButton}>
              Book Free Strategy Call
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={secondButton}>Chat on WhatsApp</a>
          </div>
          <p className="text-sm text-muted-foreground mt-5">We reply within 1 working day.</p>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default WhyChooseUs;
