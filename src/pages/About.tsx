import CallBlock from "@/components/CallBlock";
import ClientList from "@/components/ClientList";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import "@/components/home/home.css";

const facts = [
  { title: "What we want", text: "Practical AI automation that every small organization can use, not only large companies." },
  { title: "Who you work with", text: "The founder, supported by AI tools. You talk directly to the person who does the work." },
  { title: "How we work", text: "We take ownership, we are open about what works and what doesn't, and we move fast." },
];

const About = () => (
  <div className="hm">
    <PageMeta
      title="About | iResolve Global"
      description="iResolve Global is a founder-led AI automation partner for businesses in any industry."
      path="/about"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>We build AI automation, not decks.</h1>
        <p>iResolve Global takes over repetitive work, cuts marketing and sales costs, and fixes the processes that slow a business down. In any industry.</p>
      </section>
      <section className="hm-facts" aria-label="About the company">
        <dl>
          {facts.map((f) => (
            <div key={f.title}><dt>{f.title}</dt><dd>{f.text}</dd></div>
          ))}
        </dl>
      </section>
      <section className="hm-band"><ClientList /></section>
      <CallBlock title="Tell us where work gets stuck." />
    </main>
    <Footer />
  </div>
);

export default About;
