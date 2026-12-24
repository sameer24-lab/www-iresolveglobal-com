import { motion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Careers = () => (
  <div className="min-h-screen bg-background">
    <PageMeta
      title="Careers | iResolve Global"
      description="Careers at iResolve Global. There are no open roles right now, but you can still send your resume."
      path="/careers"
    />
    <Header />
    <main>
      <section className="pt-40 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Careers</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-balance">
              Build the Future of <span className="text-gradient">Work</span> With Us
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              iResolve Global is founder-led and puts AI automation to work for IT firms and small organizations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center glass rounded-2xl p-6 sm:p-10 border border-border/50">
            <h3 className="text-2xl font-heading font-bold mb-3">No open roles right now</h3>
            <p className="text-muted-foreground mb-6">
              You can still send us your resume.
            </p>
            <a
              href="mailto:careers@iresolveglobal.com"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 text-sm sm:text-base rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              careers@iresolveglobal.com
            </a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default Careers;
