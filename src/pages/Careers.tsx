import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import { EMAIL } from "@/lib/site";
import "@/components/home/home.css";

const Careers = () => (
  <div className="hm hm-short">
    <PageMeta
      title="Careers | iResolve Global"
      description="Careers at iResolve Global. There are no open roles right now, but you can still send your resume."
      path="/careers"
    />
    <Header />
    <main>
      <section className="hm-open">
        <h1>No open roles right now</h1>
        <div>
          <p>iResolve Global is run by its founder with the help of AI tools. You can still send us your resume.</p>
          <div className="hm-actions">
            <a className="hm-button" href={`mailto:${EMAIL}?subject=Resume`}>Send your resume</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Careers;
