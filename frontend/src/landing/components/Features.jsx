import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Shield, BarChart3, Network, FileSearch, Zap, ArrowUpRight } from "lucide-react";

/**
 * FEATURES — Refined technical capability modules for Cyber Industrial Grid style.
 */
const FEATURES = [
  {
    icon: Brain,
    id: "01",
    color: "var(--color-brand-blue)",
    title: "INTELLIGENT_RAG_ENGINE",
    description: "Ask complex questions about your industrial documents in plain English. Our engine retrieves technical context with certified accuracy."
  },
  {
    icon: Network,
    id: "02",
    color: "var(--color-brand-orange)",
    title: "KNOWLEDGE_GRAPH_VIS",
    description: "Dynamically build entity relationship maps connecting equipment, personnel, and regulations. Interactive, zoomable node visualization."
  },
  {
    icon: Shield,
    id: "03",
    color: "var(--color-brand-blue)",
    title: "COMPLIANCE_WATCHDOG",
    description: "Automatically audit equipment history against ISO, OSHA, and custom regulatory standards with automated gap analysis."
  },
  {
    icon: FileSearch,
    id: "04",
    color: "var(--color-brand-orange)",
    title: "TECHNICAL_INGESTION",
    description: "Multi-format support for PDFs, Excel, and images with automatic OCR, entity extraction, and structural vector indexing."
  },
  {
    icon: BarChart3,
    id: "05",
    color: "var(--color-brand-blue)",
    title: "REAL_TIME_HUD",
    description: "Live dashboards tracking asset health scores, compliance status, and knowledge coverage across your entire fleet."
  },
  {
    icon: Zap,
    id: "06",
    color: "var(--color-brand-orange)",
    title: "ENTERPRISE_API",
    description: "Integrate industrial knowledge querying directly into your existing ERP, CMMS, or custom engineering applications."
  }
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative border border-zinc-800 bg-zinc-900/10 p-8 transition-all hover:bg-zinc-900/30 overflow-hidden"
    >
      {/* Background Technical Grid on Hover */}
      <div className="absolute inset-0 industrial-grid opacity-0 group-hover:opacity-[0.05] transition-opacity"></div>
      
      {/* Structural Corner Accents */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute top-0 right-0 w-px h-full bg-zinc-700"></div>
        <div className="absolute top-0 right-0 w-full h-px bg-zinc-700"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono font-black text-zinc-700 select-none group-hover:text-brand-orange transition-colors">[{feature.id}]</span>
            <div className="w-[1px] h-3 bg-zinc-800"></div>
            <div className="p-2 border border-zinc-800 bg-black/40 group-hover:border-current transition-colors" style={{ color: feature.color }}>
              <Icon size={18} />
            </div>
          </div>
          <ArrowUpRight size={14} className="text-zinc-800 group-hover:text-zinc-400 transition-colors" />
        </div>

        <h3 className="text-xs font-mono font-black text-white uppercase tracking-[0.2em] mb-4 group-hover:translate-x-1 transition-transform">
          {feature.title}
        </h3>
        
        <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors font-medium">
          {feature.description}
        </p>

        {/* Technical Footer Status */}
        <div className="mt-8 pt-6 border-t border-zinc-900 flex items-center justify-between">
          <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest tabular-nums">PROTOCOL_ACTIVE</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-zinc-800 group-hover:bg-brand-blue/60 transition-colors"></div>
            <div className="w-1 h-1 bg-zinc-800 group-hover:bg-brand-blue/60 transition-colors [animation-delay:0.1s]"></div>
            <div className="w-1 h-1 bg-zinc-800 group-hover:bg-brand-blue/60 transition-colors [animation-delay:0.2s]"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="features" className="py-32 relative border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        {/* Section Header with Functional Design */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, x: -20 }}
          animate={titleInView ? { opacity: 1, x: 0 } : {}}
          className="mb-20 space-y-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-brand-orange"></div>
            <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-zinc-500">SYSTEM_CAPABILITIES</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter max-w-2xl leading-none">
            CORE <span className="text-brand-blue italic underline decoration-zinc-800 underline-offset-8">PROTOCOLS</span> <br />
            FOR HEAVY_ASSETS
          </h2>
        </motion.div>

        {/* Feature Grid — Rigid Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>

      {/* Decorative Background Accent */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-blue/[0.03] to-transparent pointer-events-none"></div>
    </section>
  );
}
