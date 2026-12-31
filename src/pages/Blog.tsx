import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallBlock from "@/components/CallBlock";
import PageMeta from "@/components/PageMeta";
import "@/components/home/home.css";

const posts = [
  {
    title: "What to write when a proposal goes quiet",
    text: "Three short messages for IT firms, when to send each one, and how to avoid the silence next time.",
    date: "26 December 2026",
    href: "/blog/when-a-proposal-goes-quiet",
  },
  {
    title: "Which task should a small company automate first?",
    text: "Count the time, ask three questions, and test the steps by hand before you pay for anything.",
    date: "26 December 2026",
    href: "/blog/what-to-automate-first",
  },
  {
    title: "Which accounts should sales call first?",
    text: "A simple way for IT consulting firms to spot companies that may be ready to buy, and to explain why.",
    date: "25 December 2026",
    href: "/blog/which-accounts-to-call-first",
  },
];

const Blog = () => (
  <div className="hm">
    <PageMeta
      title="Blog | iResolve Global"
      description="Practical articles about sales, follow-up and AI automation for IT firms and small organizations."
      path="/blog"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>Useful before you hire us</h1>
        <p>Practical articles about sales, follow-up and AI automation.</p>
      </section>
      <section className="hm-journal" aria-label="Articles">
        <ul>
          {posts.map((p) => (
            <li key={p.href}>
              <p>{p.date}</p>
              <div>
                <h2><Link to={p.href}>{p.title}</Link></h2>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CallBlock title="Tell us where work gets stuck." />
    </main>
    <Footer />
  </div>
);

export default Blog;
