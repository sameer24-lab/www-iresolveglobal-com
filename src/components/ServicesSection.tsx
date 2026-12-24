import { motion } from "framer-motion";
import { ArrowRight, Bot, MailCheck, PiggyBank, Target, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "ai-workflow-automation",
    icon: Bot,
    title: "AI Workflow Automation",
    description:
      "Hand repetitive work to AI agents that move data, follow up and complete multi-step tasks across the tools you already use.",
    tags: ["Agentic AI", "Connected Tools", "Automated Follow-Ups"],
    href: "/#contact",
    cta: "Talk to Us",
  },
  {
    id: "demand-generation",
    icon: Target,
    title: "Demand Generation",
    description:
      "Powered by our Intelligence Platform, which identifies and prioritizes the right accounts to target, so your campaigns reach the buyers who matter most.",
    tags: ["Intelligence Platform", "Account Prioritization", "Multi-Channel Campaigns"],
    href: "/solutions/demand-generation",
    cta: "Learn More",
  },
  {
    id: "cost-optimization",
    icon: PiggyBank,
    title: "Marketing & Sales Cost Optimization",
    description:
      "See where your marketing and sales budget goes, cut what isn't working, and automate the manual effort behind every deal.",
    tags: ["Spend Review", "Tool Consolidation", "Sales Automation"],
    href: "/#contact",
    cta: "Talk to Us",
  },
  {
    id: "process-streamlining",
    icon: Workflow,
    title: "Process Streamlining",
    description:
      "Map how work really gets done, remove the bottlenecks, and give your team simpler processes that hold up as you grow.",
    tags: ["Process Mapping", "Fewer Handoffs", "KPI Tracking"],
    href: "/#contact",
    cta: "Talk to Us",
  },
];

const ServicesSection = () => (
  <section id="solutions" className="py-24 relative">
    <div className="absolute inset-0 bg-grid opacity-30" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Our <span className="text-gradient">Solutions</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
          Start with one automation for a fixed price. Add more when it proves useful.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto mb-6"
      >
        <Link
          to="/it-firms"
          className="group flex flex-col md:flex-row md:items-center gap-6 rounded-2xl border border-primary/50 bg-card p-8 hover:border-primary transition-colors"
        >
          <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <MailCheck className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-accent mb-1">For IT firms: start here</p>
            <h3 className="font-heading text-2xl font-bold mb-2">Lead and Proposal Follow-Up</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Every new enquiry and open proposal is logged, the reply is drafted for your approval, and reminders keep going until the buyer says yes or no.
            </p>
          </div>
          <div className="flex items-center gap-2 text-primary text-sm font-semibold shrink-0">
            See how it works <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            id={s.id}
            className="scroll-mt-32"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={s.href}
              className="glass rounded-2xl p-8 group hover:border-primary/30 transition-all duration-500 block h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {s.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                {s.cta} <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
