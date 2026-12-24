import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageMeta from "@/components/PageMeta";
import { CALENDLY_URL } from "@/lib/site";

interface Props {
  metaTitle: string;
  description: string;
  path: string;
  back: { label: string; href: string };
  title: string;
  intro: string;
  /** Short line under the intro, such as the date. */
  note: string;
  callTitle: string;
  callText: string;
  children: ReactNode;
}

/** Shared page for blog posts and long case studies. */
const ArticleLayout = ({ metaTitle, description, path, back, title, intro, note, callTitle, callText, children }: Props) => (
  <div className="min-h-screen bg-background">
    <PageMeta title={metaTitle} description={description} path={path} />
    <Header />
    <main className="container mx-auto px-4 lg:px-8 pt-28 md:pt-36 pb-20">
      <article className="max-w-3xl mx-auto">
        <Link to={back.href} className="inline-flex items-center min-h-11 text-sm font-semibold text-accent hover:underline">
          {back.label}
        </Link>
        <h1 className="font-heading text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mt-4 mb-6 text-balance">{title}</h1>
        <p className="text-xl text-muted-foreground">{intro}</p>
        <p className="text-sm text-muted-foreground mt-6 pb-8 border-b border-border">{note}</p>
        <div className="mt-10 text-lg leading-relaxed [&_h2]:font-heading [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:mb-5 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_ul]:mb-5 [&_ol]:mb-5 [&_li]:mb-2">
          {children}
        </div>
        <aside className="mt-14 rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="font-heading text-2xl font-bold mb-3">{callTitle}</h2>
          <p className="text-muted-foreground mb-6">{callText}</p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Book Free Strategy Call
          </a>
        </aside>
      </article>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default ArticleLayout;
