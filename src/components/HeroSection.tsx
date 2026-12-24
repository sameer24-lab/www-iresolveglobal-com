import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, MessageCircle, PiggyBank, Target, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedCounter from "./AnimatedCounter";

const WHATSAPP_URL = "https://wa.me/917620054388?text=Hi%2C%20I%20want%20to%20grow%20my%20business%20with%20iResolve%20Global";

const pipeline = [
  {
    icon: Bot,
    title: "AI Workflow Automation",
    detail: "AI agents that handle repetitive work",
    href: "/#ai-workflow-automation",
  },
  {
    icon: Target,
    title: "Demand Generation",
    detail: "Our Intelligence Platform finds the right accounts",
    href: "/#demand-generation",
  },
  {
    icon: PiggyBank,
    title: "Marketing & Sales Cost Optimization",
    detail: "Spend less to win each customer",
    href: "/#cost-optimization",
  },
  {
    icon: Workflow,
    title: "Process Streamlining",
    detail: "Fewer steps, handoffs and delays",
    href: "/#process-streamlining",
  },
];

const metrics = [
  { end: 500, suffix: "+", label: "Leads/Month" },
  { end: 3, suffix: "×", label: "Pipeline Growth" },
  { end: 30, suffix: " Min", label: "Free Strategy Call" },
  { end: 2, suffix: " Hours", label: "Reply Time" },
];

const HeroSection = () => {
  const reduceMotion = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  });

  return (
    <section className="relative lg:min-h-screen flex items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-36 pb-16">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div {...enter(0)}>
            <p className="text-sm font-semibold text-accent mb-5">AI Workflow Automation for Small Businesses</p>
            <h1 className="font-heading text-[clamp(2.25rem,12vw,3rem)] sm:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              <span className="block">Automate Work.</span>
              <span className="block text-primary">Cut Costs.</span>
              <span className="block">Grow.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-lg mb-9 text-balance">
              We put agentic AI to work on your repetitive tasks, lower your marketing and sales costs, and streamline the way your business runs.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center whitespace-nowrap px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book Free Strategy Call
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-4 rounded-lg border border-border bg-card/60 font-bold text-base hover:border-primary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div {...enter(0.15)} className="relative">
            {/* Connector: runs between the centres of the first and last icons */}
            <div aria-hidden="true" className="absolute left-7 top-12 bottom-12 w-px bg-primary/40">
              <span className="absolute -left-[3px] w-[7px] h-16 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-accent to-transparent animate-pipeline-flow motion-reduce:hidden" />
            </div>

            <ul className="relative space-y-4">
              {pipeline.map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="group flex items-center gap-4 sm:gap-5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="shrink-0 w-14 h-14 rounded-xl bg-card border border-primary/50 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <s.icon
                        className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex-1 min-w-0 flex items-center justify-between gap-3 rounded-xl border border-border bg-card/80 px-5 py-4 min-h-24 group-hover:border-primary/60 transition-colors">
                      <span>
                        <span className="block font-heading text-lg font-semibold">{s.title}</span>
                        <span className="block text-sm text-muted-foreground mt-0.5">{s.detail}</span>
                      </span>
                      <ArrowRight
                        className="shrink-0 w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.dl
          {...enter(0.3)}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 mt-16 pt-8 border-t border-border"
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground mt-1">{m.label}</dt>
              <dd className="text-3xl md:text-4xl font-heading font-bold tabular-nums">
                <AnimatedCounter end={m.end} suffix={m.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default HeroSection;
