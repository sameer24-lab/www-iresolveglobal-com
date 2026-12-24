import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ClientList from "@/components/ClientList";
import CTASection from "@/components/CTASection";

const studies = [
  {
    title: "SaaS Company Grows Its Pipeline 3×",
    problem: "A B2B SaaS startup had inconsistent lead flow. Its sales team had capacity but not enough pipeline to work.",
    solution: "We set up outbound across email, LinkedIn and phone, with a configured CRM pipeline.",
    results: [{ metric: "3×", label: "Pipeline growth" }],
  },
];

const CaseStudies = () => (
  <div className="min-h-screen">
    <PageMeta
      title="Case Studies | iResolve Global"
      description="See what iResolve Global did for its clients and what changed."
      path="/case-studies"
    />
    <Header />
    <section className="pt-32 pb-20 relative">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            Case Studies
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Real Results, <span className="text-gradient">Real Growth</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto text-balance">
            See what we did for our clients and what changed.
          </p>
        </motion.div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {studies.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500"
            >
              <div className="p-8 md:p-10">
                <h3 className="font-heading text-xl md:text-2xl font-bold mb-6">{s.title}</h3>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <div className="text-xs font-semibold text-destructive tracking-wide mb-2">PROBLEM</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.problem}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-primary tracking-wide mb-2">SOLUTION</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.solution}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  {s.results.map((r) => (
                    <div key={r.label} className="text-center">
                      <div className="text-2xl md:text-3xl font-heading font-bold text-primary">{r.metric}</div>
                      <div className="text-xs text-muted-foreground mt-1">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          <div className="glass rounded-2xl p-8 md:p-10">
            <h3 className="font-heading text-xl md:text-2xl font-bold mb-3">An AI Agent That Ranks Sales Accounts</h3>
            <p className="text-muted-foreground mb-5">
              Our founder built it for a multinational IT consulting firm. It scores accounts by buying intent, explains why and drafts outreach. This story shows how it works, not sales results.
            </p>
            <Link to="/case-studies/account-intent-agent" className="inline-flex items-center min-h-11 font-semibold text-accent hover:underline">
              Read how it was built
            </Link>
          </div>
        </div>
      </div>
    </section>

    <ClientList />
    <CTASection />
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default CaseStudies;
