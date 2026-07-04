/**
 * HowItWorks — Animated 5-step timeline.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, Upload, Cpu, Rocket, TrendingUp } from "lucide-react";

const STEPS = [
  { icon: UserPlus, color: "#7C3AED", title: "Create Account",      desc: "Sign up in 30 seconds. No credit card required. Full access to all features." },
  { icon: Upload,   color: "#4F46E5", title: "Upload Documents",     desc: "Drag and drop PDFs, Excel files, or images. AI processes and indexes everything automatically." },
  { icon: Cpu,      color: "#2563EB", title: "AI Extracts Knowledge", desc: "Our LLM identifies equipment tags, personnel, procedures, and regulatory references from every document." },
  { icon: Rocket,   color: "#06B6D4", title: "Query & Visualize",    desc: "Ask questions, explore knowledge graphs, run compliance checks — all from one interface." },
  { icon: TrendingUp, color: "#7C3AED", title: "Scale Your Operations", desc: "Expand across plants, add more documents, integrate via API into your existing CMMS or ERP." },
];

export default function HowItWorks() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="how-it-works" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <p className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-4">Getting Started</p>
          <h2 className="text-5xl font-bold text-white mb-5">How It Works</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            From zero to AI-powered industrial insights in under 5 minutes.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600/50 via-indigo-600/30 to-transparent -translate-x-1/2" />

          <div className="space-y-16 lg:space-y-0">
            {STEPS.map((step, i) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: true, margin: "-80px" });
              const Icon = step.icon;
              const isRight = i % 2 === 0;

              return (
                <motion.div
                  key={step.title}
                  ref={ref}
                  initial={{ opacity: 0, x: isRight ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`relative lg:flex lg:items-center ${
                    isRight ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-0 lg:mb-16`}
                >
                  {/* Content box */}
                  <div className={`lg:w-5/12 ${isRight ? "lg:text-right lg:pr-16" : "lg:text-left lg:pl-16"}`}>
                    <div className={`rounded-2xl border border-white/8 bg-slate-900/50 backdrop-blur-md p-7
                                    hover:border-violet-500/30 transition-colors duration-300`}>
                      <div className={`flex items-center gap-3 mb-4 ${isRight ? "lg:flex-row-reverse" : ""}`}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                             style={{ background: `${step.color}20`, border: `1px solid ${step.color}30` }}>
                          <Icon size={18} style={{ color: step.color }} />
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                          Step {i + 1}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex lg:w-2/12 justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="w-12 h-12 rounded-full flex items-center justify-center
                                 text-white font-bold text-sm z-10 shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}80)`,
                               boxShadow: `0 0 20px ${step.color}40` }}
                    >
                      {i + 1}
                    </motion.div>
                  </div>

                  {/* Empty spacer */}
                  <div className="lg:w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
