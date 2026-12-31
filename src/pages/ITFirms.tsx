import CallBlock from "@/components/CallBlock";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CALENDLY_URL } from "@/lib/site";
import "@/components/home/home.css";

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

const ITFirms = () => (
  <div className="hm">
    <PageMeta
      title="Lead and Proposal Follow-Up Automation for IT Firms | iResolve Global"
      description="Fixed-price automation for IT consulting firms and system integrators. Leads and proposals are logged, replies are drafted for your approval, and reminders keep going."
      path="/it-firms"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>Every lead and proposal gets a follow-up.</h1>
        <div>
          <p>
            For IT consulting firms and system integrators. We build one automation that logs each new enquiry and open proposal, drafts the reply for you to approve, and keeps reminding your team until the buyer says yes or no. Fixed price, agreed before we start.
          </p>
          <div className="hm-actions">
            <a className="hm-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
            <a className="hm-quiet" href="#how">See how it works</a>
          </div>
        </div>
      </section>

      <section className="hm-screen" aria-labelledby="queue-title">
        <div>
          <div className="hm-screen-head">
            <h2 id="queue-title">Follow up today</h2>
            <p>Example with invented data</p>
          </div>
          <ul>
            {queue.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <p className="hm-status" data-open={item.act || undefined}>{item.state}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-work">
        <h2>Where IT firms lose track of deals</h2>
        <ul>
          {problems.map((p) => (
            <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
          ))}
        </ul>
      </section>

      <section id="how" className="hm-flow" data-tone="dark">
        <h2>How it works</h2>
        <p>It runs on the tools you already use. A person in your team approves every message before it goes out.</p>
        <ol>
          {steps.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="hm-price">
        <h2>What the fixed price covers</h2>
        <div>
          <h3>Included</h3>
          <ul>{included.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>Not included</h3>
          <ul>{notIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="hm-weeks hm-weeks-mid">
        <h2>Three weeks to build, then you go live</h2>
        <ol>
          {weeks.map((w) => (
            <li key={w.when}><span>{w.when}</span><h3>{w.title}</h3><p>{w.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="hm-questions">
        <h2>Questions IT firms ask</h2>
        <Accordion type="single" collapsible defaultValue="0">
          {questions.map((item, i) => (
            <AccordionItem key={item.q} value={String(i)}>
              <AccordionTrigger className="text-left hover:no-underline">{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CallBlock
        title="Bring one real example to the call"
        text="Tell us about a lead or proposal that went quiet. In 30 minutes we'll map where the follow-up broke and tell you if this automation would help."
      />
    </main>
    <Footer />
  </div>
);

export default ITFirms;
