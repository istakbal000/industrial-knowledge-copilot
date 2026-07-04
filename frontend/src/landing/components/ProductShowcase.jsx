import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Network, Shield } from "lucide-react";

/**
 * ProductShowcase — High-fidelity technical module previews.
 * Refined for Cyber Industrial Grid style.
 */
const SHOWCASES = [
  {
    icon: Brain,
    tag: "AI_POWERED_QA",
    title: "DECODE_TECHNICAL_DATA",
    description: "Natural language queries against your entire document corpus. The RAG engine retrieves technical context and synthesizes precise answers in milliseconds.",
    bullets: [
      "SOURCE_CITATION_SYNC",
      "MULTI_DOC_REASONING",
      "EQUIPMENT_SPEC_AWARE",
      "GROQ_ACCELERATED_LVM",
    ],
    visual: (
      <div className="border border-zinc-800 bg-zinc-950 p-6 space-y-4 font-mono relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-10">
          <div className="absolute top-2 right-2 w-full h-full border-t border-r border-white"></div>
        </div>
        <div className="flex items-center justify-between mb-4 border-b border-zinc-900 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
            <span className="text-zinc-600 text-[9px] uppercase tracking-widest">Live_Knowledge_Stream</span>
          </div>
          <span className="text-[8px] text-zinc-800 font-black tracking-tighter">REF: TR-442</span>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-3 text-[10px] text-zinc-500 flex gap-2">
          <span className="text-brand-orange opacity-40 select-none">$</span>
          <span className="truncate">GET_ANALYSIS --TARGET=Pump-204</span>
        </div>
        <div className="bg-brand-blue/5 border-l-2 border-l-brand-blue p-4 text-[11px] text-zinc-300 leading-relaxed font-sans">
          <span className="font-mono text-[9px] block mb-2 text-brand-blue font-bold uppercase tracking-widest">// ANALYSIS_RESULT</span>
          Vibration alert detected on <span className="text-white font-mono">2025-11-15</span>. Recommended action: 
          Replace bearing within 30 days to prevent drive shaft failure.
        </div>
      </div>
    ),
    flip: false,
  },
  {
    icon: Network,
    tag: "KNOWLEDGE_GRAPH",
    title: "MAP_INDUSTRIAL_ENTITIES",
    description: "Interactive graph visualization showing relationships between equipment, personnel, documents, and regulatory standards. Trace lineage instantly.",
    bullets: [
      "ZOOMABLE_NODE_MATRIX",
      "ASSET_RELATION_MAP",
      "REGULATORY_CHAINS",
      "HTML_VIZ_EXPORT",
    ],
    visual: (
      <div className="border border-zinc-800 bg-zinc-950 p-6 flex flex-col items-center justify-center relative overflow-hidden h-64">
        <div className="absolute inset-0 industrial-grid opacity-10"></div>
        <svg viewBox="0 0 300 180" className="w-full h-full relative z-10">
          {[
            [150, 90, 60, 40], [150, 90, 240, 40], [150, 90, 60, 140],
            [150, 90, 240, 140], [150, 90, 40, 90], [150, 90, 260, 90],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="var(--color-brand-blue)" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.3" />
          ))}
          <rect x="130" y="75" width="40" height="30" fill="#000" stroke="var(--color-brand-orange)" strokeWidth="1" />
          <text x="150" y="93" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold" fontFamily="monospace">PUMP-204</text>
          {[
            [60, 40, "DOC_01", "#1E90FF"],
            [240, 40, "REG_55", "#1E90FF"],
            [60, 140, "TECH_SK", "#FF4500"],
            [240, 140, "ISO_STD", "#FF4500"],
          ].map(([cx, cy, label, color], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="#000" stroke={color} strokeWidth="1" />
              <text x={cx} y={cy + 3} textAnchor="middle" fontSize="4" fill={color} fontWeight="bold" fontFamily="monospace">{label}</text>
            </g>
          ))}
        </svg>
      </div>
    ),
    flip: true,
  }
];

function ShowcaseItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center ${index > 0 ? "mt-32" : ""}`}
    >
      {/* ── Text Copy Segment ── */}
      <div className={`lg:col-span-5 ${item.flip ? "lg:order-2" : ""}`}>
        <div className="inline-flex items-center gap-3 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-500 text-[9px] font-mono font-black uppercase tracking-[0.3em] mb-8">
          <Icon size={12} className="text-brand-orange" />
          {item.tag}
        </div>
        <h3 className="text-3xl lg:text-5xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
          {item.title.split('_').map((word, i) => (
            <span key={i} className={i % 2 !== 0 ? "text-brand-blue italic underline decoration-zinc-800 underline-offset-4" : ""}>{word} </span>
          ))}
        </h3>
        <p className="text-zinc-500 text-lg leading-relaxed mb-10 font-medium">{item.description}</p>
        <ul className="space-y-4">
          {item.bullets.map((b) => (
            <li key={b} className="flex items-center gap-4 group">
              <div className="w-1 h-1 bg-brand-orange group-hover:scale-150 transition-transform"></div>
              <span className="text-zinc-400 font-mono text-[10px] font-bold uppercase tracking-widest group-hover:text-white transition-colors">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Visual Prototype Block ── */}
      <div className={`lg:col-span-7 ${item.flip ? "lg:order-1" : ""}`}>
        <div className="relative border border-zinc-800 bg-zinc-900/10 p-2 shadow-2xl">
          {/* Structural corner deco */}
          <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-zinc-800 pointer-events-none"></div>
          <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-zinc-800 pointer-events-none"></div>
          
          <div className="relative bg-zinc-950/50 backdrop-blur-sm shadow-inner">
            {item.visual}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductShowcase() {
  return (
    <section className="py-40 relative bg-zinc-950">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-24 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-brand-blue"></div>
            <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-zinc-500">SYSTEM_DEEP_DIVE</span>
          </div>
          <h2 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none">
            OPERATIONAL_PROTOTYPE
          </h2>
        </div>
        
        {SHOWCASES.map((item, i) => (
          <ShowcaseItem key={item.title} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
