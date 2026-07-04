/**
 * Integrations — Logo grid with hover effects.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

// Placeholder icons for integrations (using text/colors since we don't have SVG logos here)
const INTEGRATIONS = [
  { name: "GitHub",   color: "#ffffff" },
  { name: "Slack",    color: "#E01E5A" },
  { name: "Discord",  color: "#5865F2" },
  { name: "Google",   color: "#4285F4" },
  { name: "Microsoft",color: "#00A4EF" },
  { name: "OpenAI",   color: "#10A37F" },
  { name: "AWS",      color: "#FF9900" },
  { name: "Vercel",   color: "#ffffff" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Notion",   color: "#ffffff" },
  { name: "Linear",   color: "#5E6AD2" },
  { name: "Jira",     color: "#0052CC" },
];

function IntegrationCard({ int, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5, scale: 1.05 }}
      className="flex flex-col items-center justify-center p-6 rounded-2xl
                 bg-slate-900/30 border border-white/5 backdrop-blur-sm
                 hover:bg-slate-800/50 hover:border-white/10 transition-colors
                 cursor-pointer group"
    >
      <div 
        className="w-12 h-12 rounded-xl mb-3 flex items-center justify-center
                   text-lg font-bold shadow-lg opacity-80 group-hover:opacity-100
                   transition-opacity"
        style={{ background: `linear-gradient(135deg, ${int.color}20, ${int.color}10)` }}
      >
        <span style={{ color: int.color }}>{int.name[0]}</span>
      </div>
      <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
        {int.name}
      </span>
    </motion.div>
  );
}

export default function Integrations() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-violet-950/10 to-[#09090B]" />
      
      <div className="relative max-w-[1400px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-4">Ecosystem</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">Plays nicely with your tools</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Connect your existing data sources and workflows seamlessly.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {INTEGRATIONS.map((int, i) => (
            <IntegrationCard key={int.name} int={int} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
