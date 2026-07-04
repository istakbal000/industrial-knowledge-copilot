import { motion } from "framer-motion";
import { Zap, Activity } from "lucide-react";

/**
 * FinalCTA — Refined technical close for Cyber Industrial Grid style.
 */
export default function FinalCTA() {
  return (
    <section className="py-40 relative overflow-hidden border-t border-zinc-900 bg-zinc-950">
      {/* ── Background Technical Elements ── */}
      <div className="absolute inset-0 industrial-grid opacity-[0.15]" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-brand-orange/[0.02] to-zinc-950" />
      
      {/* Animated Core Power Orb */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   w-[800px] h-[800px] bg-brand-orange rounded-full blur-[150px] -z-10"
      />

      <div className="relative max-w-[1000px] mx-auto px-6 text-center">
        {/* Functional System Badge */}
        <div className="inline-flex items-center gap-4 px-6 py-2 bg-zinc-900 border border-zinc-800 text-[10px] font-mono font-black uppercase tracking-[0.4em] text-zinc-500 mb-10">
          <Activity size={12} className="text-brand-orange animate-pulse" />
          READY_FOR_DEPLOYMENT // 2026_CORE_V2
        </div>
        
        <h2 className="text-5xl lg:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-[0.9]">
          INITIALIZE <br />
          <span className="text-brand-blue">ASSET_INTELLIGENCE</span>
        </h2>
        
        <p className="text-lg text-zinc-500 mb-14 max-w-xl mx-auto font-medium leading-relaxed font-sans">
          The manual search era is over. Optimize your industrial maintenance cycle with certified AI insights generated from your own data streams.
        </p>
        
        {/* Action Matrix Segment */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => { window.location.hash = "#login"; }}
            className="group relative w-full sm:w-auto px-12 py-5 bg-white text-black font-mono font-black uppercase text-[13px] tracking-widest transition-all hover:bg-brand-orange active:scale-[0.98] shadow-[10px_10px_0_0_rgba(255,69,0,0.15)]"
          >
            START_CORE_INIT
            <div className="absolute top-0 right-0 w-2 h-2 bg-zinc-900 group-hover:bg-black transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-zinc-900 group-hover:bg-black transition-colors"></div>
          </button>
          
          <button className="w-full sm:w-auto px-12 py-5 border border-zinc-800 bg-zinc-900/50 text-zinc-400 font-mono font-black uppercase text-[11px] tracking-widest transition-all hover:bg-white hover:text-black flex items-center justify-center gap-3 active:scale-[0.98]">
            VIEW_SPECS <Zap size={14} className="text-brand-blue" />
          </button>
        </div>

        {/* Technical HUD Footer */}
        <div className="mt-20 pt-10 border-t border-zinc-900 grid grid-cols-3 gap-4 font-mono">
          {[
            { label: "SYNC_NODES", val: "OPERATIONAL" },
            { label: "AUTH_GATE", val: "ACTIVE" },
            { label: "ENCRYPTION", val: "AES_256" },
          ].map(({ label, val }) => (
            <div key={label} className="space-y-1">
              <p className="text-[8px] text-zinc-700 uppercase tracking-widest font-bold">{label}</p>
              <p className="text-[10px] text-zinc-500 font-black">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
