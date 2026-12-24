import { motion } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";
import Header from "@/components/Header";
import PageMeta from "@/components/PageMeta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";

const values = [
  { icon: Target, title: "Mission", description: "Help IT firms and small organizations do more with less by putting agentic AI to work on everyday workflows, marketing and sales." },
  { icon: Eye, title: "Vision", description: "To make practical AI automation something every small organization can use, not just large companies." },
  { icon: Heart, title: "Values", description: "Ownership, transparency, and speed. We treat your business as our own and execute with relentless focus." },
  { icon: Users, title: "People", description: "iResolve Global is founder-led and supported by AI tools. You work directly with the person doing the work." },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <PageMeta
      title="About | iResolve Global"
      description="iResolve Global is a founder-led AI workflow automation partner for IT firms and small organizations."
      path="/about"
    />
    <Header />
    <main>
      <section className="pt-40 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs font-semibold tracking-widest uppercase mb-6">
              About iResolve Global
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-balance">
              We Build <span className="text-gradient">AI Automation</span>, Not Decks
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              iResolve Global is an AI workflow automation partner for IT firms and small organizations. We automate repetitive work, cut marketing and sales costs, and streamline the processes that slow you down.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <v.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{v.title}</h3>
              <p className="text-muted-foreground">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <AboutSection />
      <CTASection />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default About;
