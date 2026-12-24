import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageMeta from "@/components/PageMeta";

const posts = [
  {
    title: "Which accounts should sales call first?",
    text: "A simple way for IT consulting firms to spot companies that may be ready to buy, and to explain why.",
    date: "25 December 2026",
    href: "/blog/which-accounts-to-call-first",
  },
];

const Blog = () => (
  <div className="min-h-screen bg-background flex flex-col">
    <PageMeta
      title="Blog | iResolve Global"
      description="Practical articles about sales, follow-up and AI automation for IT firms and small organizations."
      path="/blog"
    />
    <Header />
    <main className="container mx-auto px-4 lg:px-8 pt-28 md:pt-36 pb-20 flex-1">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-4">Blog</h1>
        <p className="text-xl text-muted-foreground mb-12">Practical articles about sales, follow-up and AI automation.</p>
        <ul className="divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.href} className="py-8">
              <h2 className="font-heading text-2xl font-bold mb-2">
                <Link to={p.href} className="hover:text-accent transition-colors">{p.title}</Link>
              </h2>
              <p className="text-muted-foreground mb-3">{p.text}</p>
              <p className="text-sm text-muted-foreground">{p.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default Blog;
