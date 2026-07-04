/**
 * CaseStudies — Three large cards highlighting customer success stories.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BarChart, ShieldCheck, Zap } from "lucide-react";

const STUDIES = [
  {
    company: "Nexus Energy",
    icon: Zap,
    color: "from-amber-500/20 to-orange-600/20",
    border: "border-amber-500/30",
    textHover: "group-hover:text-amber-400",
    challenge: "Scaling maintenance across 12 offshore rigs with decentralized PDF manuals.",
    solution: "Ingested 40,000 pages of technical documentation into IKCopilot.",
    result: "85% reduction in time-to-resolution for critical machinery faults.",
  },
  {
    company: "Global Manufacturing Corp",
    icon: BarChart,
    color: "from-violet-500/20 to-fuchsia-600/20",
    border: "border-violet-500/30",
    textHover: "group-hover:text-violet-400",
    challenge: "Losing institutional knowledge as senior engineers retired.",
    solution: "Created dynamic knowledge graphs mapping experts to specific equipment histories.",
    result: "Onboarded new technicians 3x faster with instant contextual RAG answers.",
  },
  {
    company: "Apex Heavy Industries",
    icon: ShieldCheck,
    color: "from-cyan-500/20 to-blue-600/20",
    border: "border-cyan-500/30",
    textHover: "group-hover:text-cyan-400",
    challenge: "Failed 2 consecutive OSHA compliance audits due to missing paperwork.",
    solution: "Automated daily compliance gap analysis across all active work orders.",
    result: "Achieved 100% compliance score in latest audit, saving $2M+ in potential fines.",
  },
];

function StudyCard({ study, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = study.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`group relative rounded-2xl bg-slate-900/40 border border-white/5 
                 p-8 overflow-hidden hover:bg-slate-800/60 hover:${study.border} 
                 transition-all duration-300 cursor-pointer`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-0 
                      group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <Icon className={`text-slate-400 ${study.textHover} transition-colors`} size={24} />
          <h3 className="text-xl font-bold text-white">{study.company}</h3>
        </div>

        <div className="space-y-4 mb-8 flex-1">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Challenge</span>
            <p className="text-sm text-slate-300 mt-1">{study.challenge}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Solution</span>
            <p className="text-sm text-slate-300 mt-1">{study.solution}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Result</span>
            <p className="text-sm font-medium text-white mt-1">{study.result}</p>
          </div>
        </div>

        <div className={`flex items-center gap-2 text-sm font-medium text-slate-400 
                        ${study.textHover} transition-colors mt-auto`}>
          Read Full Story <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section className="py-24 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-4">Case Studies</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Real ROI for Heavy Industry</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIES.map((study, i) => (
            <StudyCard key={study.company} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
