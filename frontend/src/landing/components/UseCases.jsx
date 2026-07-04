/**
 * UseCases — Industry-specific cards.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Factory, Zap, HardHat, Droplet, Truck, ShieldAlert } from "lucide-react";

const USE_CASES = [
  { icon: Factory,     color: "#7C3AED", title: "Manufacturing",    desc: "Reduce downtime by accessing repair procedures instantly across global assembly lines." },
  { icon: Zap,         color: "#4F46E5", title: "Energy & Utilities",desc: "Navigate complex compliance regulations and grid maintenance logs with AI-powered search." },
  { icon: HardHat,     color: "#2563EB", title: "Construction",      desc: "Cross-reference site safety reports and heavy machinery manuals directly from the field." },
  { icon: Droplet,     color: "#06B6D4", title: "Oil & Gas",         desc: "Trace pipeline inspection histories and offshore platform incident reports via knowledge graphs." },
  { icon: Truck,       color: "#7C3AED", title: "Logistics",         desc: "Manage fleet maintenance schedules and compliance audits across thousands of vehicles." },
  { icon: ShieldAlert, color: "#4F46E5", title: "Safety Auditing",   desc: "Automatically detect OSHA compliance gaps across all standard operating procedures." },
];

function UseCaseCard({ useCase, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = useCase.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl bg-slate-900/40 border border-white/5
                 p-8 overflow-hidden hover:bg-slate-800/40 transition-colors"
    >
      {/* Background glow on hover */}
      <div 
        className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[80px]
                   opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ backgroundColor: useCase.color }}
      />
      
      <div className="relative z-10">
        <Icon size={32} style={{ color: useCase.color }} className="mb-6" />
        <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{useCase.desc}</p>
      </div>
    </motion.div>
  );
}

export default function UseCases() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="use-cases" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-4">Solutions</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Built for every heavy industry</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Whether you operate offshore rigs or gigafactories, IKCopilot adapts to your specific operational vocabulary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc, i) => (
            <UseCaseCard key={uc.title} useCase={uc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
