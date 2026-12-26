import { motion } from "framer-motion";
import { FileCheck, UserCheck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";

const reasons = [
  {
    icon: UserCheck,
    title: "You work with the founder",
    description: "The person on your first call also plans and builds the work.",
  },
  {
    icon: FileCheck,
    title: "Agreed in writing first",
    description: "You know the work, the price and how we measure success before we start. There is no long contract.",
  },
  {
    icon: Wrench,
    title: "Built, not just advised",
    description: "You get a tested automation that runs on the tools you already use, not a report.",
  },
];

const WhyChooseUsSection = () => (
  <section id="why-us" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Why <span className="text-gradient">Choose Us</span>?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          The person you talk to is the person who builds it.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
              <r.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-bold mb-3">{r.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{r.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/why-choose-us" className="inline-flex items-center min-h-11 font-semibold text-accent hover:underline">
          See how we work and when we're the right fit
        </Link>
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
