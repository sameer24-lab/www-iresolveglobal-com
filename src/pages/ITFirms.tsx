import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageMeta from "@/components/PageMeta";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CALENDLY_URL, EMAIL } from "@/lib/site";

const queue = [
  { title: "New enquiry: cloud migration", detail: "Came in through the website form. Reply drafted.", state: "Ready for your approval", act: true },
  { title: "Open proposal: ERP support contract", detail: "Sent 6 days ago, no answer. Follow-up drafted.", state: "Ready for your approval", act: true },
  { title: "Security review enquiry", detail: "Buyer asked for a call next week.", state: "Reminder set for Tuesday", act: false },
];

const problems = [
  { title: "Enquiries wait", text: "The people who can answer are busy on client projects, so a new lead sits in the inbox." },
  { title: "Proposals go quiet", text: "You spend days on a proposal and send it. Then nobody owns the next message." },
  { title: "The CRM falls behind", text: "Updates depend on someone remembering, so the owner can't see what is still open." },
];

const steps = [
  { title: "Log", text: "New leads and open proposals go into your CRM or spreadsheet automatically." },
  { title: "Draft", text: "AI writes a reply using the details of that enquiry or proposal." },
  { title: "Approve", text: "You or your team edit, approve or reject it. Nothing is sent without a person saying yes." },
  { title: "Remind", text: "If the buyer doesn't answer, the next follow-up is prepared. It stops when they say yes or no." },
];

const included = [
  "One lead source, one CRM or spreadsheet, and one inbox, connected",
  "Reply and follow-up drafts written in your firm's style",
  "An activity log and an off switch",
  "A before-and-after check of reply time and missed follow-ups",
  "A handover session for your team",
];

const notIncluded = [
  "Your own software subscriptions",
  "Finding new leads for you",
  "Extra tools or workflows, which we quote separately",
];

const weeks = [
  { when: "Week 1", title: "Measure and connect", text: "We record how follow-up works today and get access to the agreed tools." },
  { when: "Weeks 2 and 3", title: "Build and test", text: "We build the workflow, tune the drafts with your feedback, and test it before real buyers see anything." },
  { when: "Week 4", title: "Go live", text: "Your team starts using it, and we check it daily for the first week." },
];

const questions = [
  { q: "Why not build it ourselves?", a: "You probably could. The question is whether you want your engineers on it instead of client work. We do it for a fixed price, and your team only needs to give access and feedback." },
  { q: "Will AI send messages to our buyers by itself?", a: "No. It prepares drafts, and a person in your team approves each one." },
  { q: "What happens to our client data?", a: "We agree in writing which data the system can use before we connect anything, and we ask only for the access it needs." },
  { q: "Who will we work with?", a: "You work directly with the founder, from the first call to go-live. We build for one client at a time." },
  { q: "Can we offer this to our own clients?", a: "We are open to it. Let's get it working in your firm first, then talk about a partner arrangement." },
  { q: "Do you work with firms outside India?", a: "Yes. We are based in India and arrange call times to suit your time zone." },
];

const mainButton =
  "inline-flex items-center justify-center px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const secondButton =
  "inline-flex items-center justify-center px-6 py-4 rounded-lg border border-border bg-card/60 font-bold hover:border-primary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const ITFirms = () => (
  <div className="min-h-screen bg-background">
    <PageMeta
      title="Lead and Proposal Follow-Up Automation for IT Firms | iResolve Global"
      description="Fixed-price automation for IT consulting firms and system integrators. Leads and proposals are logged, replies are drafted for your approval, and reminders keep going."
      path="/it-firms"
    />
    <Header />
    <main>
      <section className="pt-28 md:pt-36 pb-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[1.08fr_.92fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-accent mb-5">For IT consulting firms and system integrators</p>
            <h1 className="font-heading text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight mb-6 text-balance">
              Every lead and proposal gets a follow-up.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-9">
              We build one automation that logs each new enquiry and open proposal, drafts the reply for you to approve, and keeps reminding your team until the buyer says yes or no. Fixed price, agreed before we start.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={mainButton}>
                Book Free Strategy Call
              </a>
              <a href="#how" className={secondButton}>See How It Works</a>
            </div>
          </div>

          <div role="group" aria-label="Example follow-up list with invented data" className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex flex-wrap justify-between gap-x-4 px-5 py-4 border-b border-border">
              <span className="font-semibold">Follow up today</span>
              <span className="text-sm text-muted-foreground">Example with invented data</span>
            </div>
            <ul className="divide-y divide-border">
              {queue.map((item) => (
                <li key={item.title} className="px-5 py-4">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{item.detail}</p>
                  <span className={`inline-block mt-2.5 px-2.5 py-1 rounded-md text-sm font-semibold ${item.act ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                    {item.state}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Where IT firms lose track of deals</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((p) => (
              <div key={p.title} className="border-t-2 border-primary pt-5">
                <h3 className="font-heading text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-20 scroll-mt-16 bg-card border-y border-border">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-lg text-muted-foreground">
              It runs on the tools you already use. A person in your team approves every message before it goes out.
            </p>
          </div>
          <ol className="divide-y divide-border">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] py-5 first:pt-0 last:pb-0">
                <span aria-hidden="true" className="font-heading text-xl font-bold text-primary">{i + 1}</span>
                <div>
                  <h3 className="font-heading text-xl font-bold mb-1">{s.title}</h3>
                  <p className="text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">What the fixed price covers</h2>
          <div className="grid md:grid-cols-[1.25fr_.75fr] gap-10 lg:gap-16">
            <div>
              <h3 className="font-heading text-xl font-bold mb-4">Included</h3>
              <ul className="list-disc pl-5 space-y-2.5 marker:text-primary">
                {included.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold mb-4">Not included</h3>
              <ul className="list-disc pl-5 space-y-2.5 text-muted-foreground">
                {notIncluded.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Three weeks to build, then you go live</h2>
          <div className="grid md:grid-cols-[1fr_2fr_1fr] gap-5">
            {weeks.map((w) => (
              <div key={w.when} className="rounded-xl border border-border bg-background p-6">
                <p className="text-sm font-semibold text-accent mb-1">{w.when}</p>
                <h3 className="font-heading text-xl font-bold mb-2">{w.title}</h3>
                <p className="text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Questions IT firms ask</h2>
          <Accordion type="single" collapsible defaultValue="0">
            {questions.map((item, i) => (
              <AccordionItem key={item.q} value={String(i)}>
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline hover:text-primary">{item.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20 bg-card border-t border-border text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Bring one real example to the call</h2>
          <p className="text-lg text-muted-foreground mb-9">
            Tell us about a lead or proposal that went quiet. In 30 minutes we'll map where the follow-up broke and tell you if this automation would help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={mainButton}>
              Book Free Strategy Call
            </a>
            <a href={`mailto:${EMAIL}`} className={secondButton}>Email Us</a>
          </div>
          <p className="text-sm text-muted-foreground mt-5">We reply within 1 working day.</p>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default ITFirms;
