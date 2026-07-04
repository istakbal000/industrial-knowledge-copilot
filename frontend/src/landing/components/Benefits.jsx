/**
 * Benefits — Animated checklist of platform benefits.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, TrendingUp, Clock, DollarSign, Shield, Server, Headphones, Zap } from "lucide-react";

const BENEFITS = [
  { icon: TrendingUp, color: "#7C3AED", title: "Increase Productivity by 40%", desc: "Engineers find answers in seconds, not hours spent searching binders" },
  { icon: Clock,      color: "#4F46E5", title: "Save 8 Hours Per Week Per Team", desc: "Automated document processing eliminates manual indexing workflows" },
  { icon: DollarSign, color: "#2563EB", title: "Reduce Compliance Costs by 60%", desc: "Catch regulatory gaps before audits — not during them" },
  { icon: Shield,     color: "#06B6D4", title: "Enterprise-Grade Security", desc: "SOC 2 Type II, data encryption at rest and in transit" },
  { icon: Server,     color: "#7C3AED", title: "Infinitely Scalable Infrastructure", desc: "From 10 documents to 10 million — ChromaDB handles the load" },
  { icon: Headphones, color: "#4F46E5", title: "24/7 Expert Support", desc: "Dedicated industrial AI specialists, not generic helpdesk tickets" },
];

function BenefitItem({ benefit, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = benefit.icon;

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex items-start gap-4 group"
    >
      <div
        className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5
                   transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${benefit.color}20`, border: `1px solid ${benefit.color}30` }}
      >
        <Icon size={18} style={{ color: benefit.color }} />
      </div>
      <div>
        <h4 className="text-white font-semibold text-base mb-1">{benefit.title}</h4>
        <p className="text-slate-400 text-sm leading-relaxed">{benefit.desc}</p>
      </div>
    </motion.li>
  );
}

// Illustration — abstract industrial plant with AI overlay
function BenefitsIllustration() {
  return (
    <div className="relative rounded-2xl border border-white/8 bg-slate-900/50 backdrop-blur-md
                    p-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/8 to-indigo-600/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      {/* Placeholder illustration — Industrial plant schematic */}
      <div className="relative z-10 space-y-6">
        <div className="text-center mb-4">
          <p className="text-xs text-slate-500 uppercase tracking-widest">Live System Metrics</p>
        </div>

        {/* Metric rows */}
        {[
          { label: "Document Processing Speed", value: 94, color: "#7C3AED" },
          { label: "Query Accuracy", value: 97, color: "#4F46E5" },
          { label: "Compliance Coverage", value: 89, color: "#2563EB" },
          { label: "System Uptime", value: 99.99, color: "#06B6D4" },
        ].map(({ label, value, color }) => (
          <div key={label}>
            <div className="flex justify-between mb-2">
              <span className="text-xs text-slate-400">{label}</span>
              <span className="text-xs font-semibold" style={{ color }}>{value}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${value}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        ))}

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
          {[
            { val: "47ms", label: "Avg. Query Time" },
            { val: "99.99%", label: "Uptime SLA" },
            { val: "10M+", label: "API Calls/Day" },
          ].map(({ val, label }) => (
            <div key={label} className="text-center">
              <p className="text-lg font-bold text-white">{val}</p>
              <p className="text-[10px] text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Benefits() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <p className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-4">Why Choose Us</p>
          <h2 className="text-5xl font-bold text-white mb-5">Built for Real Results</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Not just AI for AI's sake — measurable productivity gains from day one.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Illustration */}
          <BenefitsIllustration />

          {/* Checklist */}
          <ul className="space-y-6">
            {BENEFITS.map((b, i) => (
              <BenefitItem key={b.title} benefit={b} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
