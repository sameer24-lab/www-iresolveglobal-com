import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallBlock from "@/components/CallBlock";
import PageMeta from "@/components/PageMeta";
import "@/components/home/home.css";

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
  <div className="hm">
    <PageMeta title={metaTitle} description={description} path={path} />
    <Header />
    <main>
      <article className="hm-article">
        <header>
          <Link to={back.href} className="hm-quiet">{back.label}</Link>
          <h1>{title}</h1>
          <p>{intro}</p>
          <p className="hm-small">{note}</p>
        </header>
        <div className="hm-prose">{children}</div>
      </article>
      <CallBlock title={callTitle} text={callText} />
    </main>
    <Footer />
  </div>
);

export default ArticleLayout;
