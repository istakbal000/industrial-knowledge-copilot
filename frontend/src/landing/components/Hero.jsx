import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Play, Shield, Database, Cpu, Lock } from "lucide-react";

/**
 * HeroBackground — Technical grid with subtle scanlines and data-node video.
 */
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Industrial Grid */}
      <div className="absolute inset-0 industrial-grid opacity-[0.15]" />
      
      {/* Slow Moving Data Streams Video - Using inspiration assets */}
      <div className="absolute inset-0 bg-zinc-950/40 z-[1]"></div>
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08] mix-blend-lighten"
        poster="https://images.pexels.com/videos/34993294/pexels-photo-34993294.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
      >
        <source src="https://videos.pexels.com/video-files/34993294/14825490_360_640_30fps.mp4" type="video/mp4" />
      </video>

      {/* Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full
                      bg-brand-orange/[0.03] blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full
                      bg-brand-blue/[0.03] blur-[100px]" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-[2] opacity-[0.03]"></div>
    </div>
  );
}

/**
 * TechCard — Rigid, 1px border card for industrial data display.
 */
function TechCard({ className, delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: -5 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute border border-zinc-800 bg-zinc-950/90 backdrop-blur-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden group/card ${className}`}
    >
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brand-orange/40 group-hover/card:border-brand-orange transition-colors"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brand-blue/40 group-hover/card:border-brand-blue transition-colors"></div>
      
      {/* Edge Light Effect */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent"></div>
      
      {children}
    </motion.div>
  );
}

/**
 * FloatingDashboard — The "Cyber Industrial" visual center.
 */
function FloatingDashboard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotY = useTransform(x, [-0.5, 0.5], [-10, 10]);
  const springRotX = useSpring(rotX, { stiffness: 80, damping: 20 });
  const springRotY = useSpring(rotY, { stiffness: 80, damping: 20 });

  const containerRef = useRef(null);
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springRotX, rotateY: springRotY, transformStyle: "preserve-3d" }}
      className="relative w-full h-[580px] perspective-2000"
    >
      {/* [ 01 ] Main Analytics Hub */}
      <TechCard className="top-0 left-0 right-0 p-6 z-[3]" delay={0.2}>
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-brand-orange animate-pulse"></div>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">// ASSET_HEALTH_INDEX_STREAM</p>
            </div>
            <p className="text-4xl font-mono font-bold text-white tabular-nums tracking-tighter">
              94.7<span className="text-sm text-zinc-600 ml-1">v.2</span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="px-3 py-1 bg-brand-orange/10 border border-brand-orange/30">
              <span className="text-[10px] font-mono font-bold text-brand-orange uppercase">+2.3% OVER_BASE</span>
            </div>
            <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-tighter tabular-nums">LATENCY: 12ms</span>
          </div>
        </div>
        
        {/* Mock Sparkline bars */}
        <div className="flex items-end gap-[2px] h-16 mb-8 border-b border-zinc-900 pb-2">
          {[30, 45, 38, 52, 48, 60, 55, 68, 62, 74, 70, 84, 78, 94].map((v, i) => (
            <div key={i} className="flex-1 bg-brand-blue/20 border-t border-brand-blue/40 group-hover:bg-brand-blue/40 transition-all" style={{height: `${v}%`}} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8 font-mono">
          {[
            { label: "Active_Assets", val: "247" },
            { label: "Synced_Docs", val: "1.8K" },
            { label: "AI_Clusters", val: "12" },
          ].map(({ label, val }) => (
            <div key={label} className="relative pl-4 border-l border-zinc-900">
              <p className="text-xl font-bold text-white tracking-tighter">{val}</p>
              <p className="text-[9px] text-zinc-600 uppercase tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </div>
      </TechCard>

      {/* [ 02 ] Knowledge Stream (bottom-left) */}
      <TechCard className="bottom-0 left-[-5%] w-[65%] p-5 z-[4]" delay={0.4}>
        <div className="flex items-center justify-between mb-4 border-b border-zinc-900 pb-2">
          <div className="flex items-center gap-2">
            <Database size={12} className="text-brand-orange" />
            <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">RAG_KNOWLEDGE_PIPELINE</span>
          </div>
          <span className="text-[8px] font-mono text-zinc-700">NODE: 7F-92-A1</span>
        </div>
        <div className="space-y-4">
          <div className="bg-zinc-900/50 p-3 text-[11px] font-mono text-zinc-500 border-l border-zinc-800 flex gap-3">
            <span className="text-brand-orange opacity-40">$</span>
            <span className="flex-1">GET_MAINTENANCE_LOGS // TARGET: Pump-204</span>
          </div>
          <div className="bg-brand-blue/5 border border-brand-blue/10 p-4 text-[11px] font-sans text-brand-blue leading-relaxed relative">
            <span className="font-mono text-[9px] block mb-2 opacity-60 uppercase tracking-widest border-b border-brand-blue/10 pb-1">Copilot Analysis Result:</span>
            Bearing replaced on <span className="text-white font-mono">2025-11-12</span>. Maintenance cycle optimized. Reference: <span className="underline decoration-dotted cursor-help">#772-SOP</span>.
          </div>
        </div>
      </TechCard>

      {/* [ 03 ] Compliance Status HUD (bottom-right) */}
      <TechCard className="bottom-[10%] right-[-8%] w-[45%] p-5 z-[5]" delay={0.6}>
        <div className="flex items-center gap-2 mb-4">
          <Shield size={12} className="text-emerald-500" />
          <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">COMPLIANCE_WATCHDOG</span>
        </div>
        <div className="space-y-3 font-mono text-[10px]">
          {[
            { tag: "ISO-55001", status: "PASS", color: "text-emerald-500", bg: "bg-emerald-500/10" },
            { tag: "SAFETY_SOP", status: "FAIL", color: "text-brand-orange", bg: "bg-brand-orange/10" },
            { tag: "REG_DATA", status: "SYNC", color: "text-brand-blue", bg: "bg-brand-blue/10" },
          ].map((n, i) => (
            <div key={i} className="flex items-center justify-between border-b border-zinc-900 pb-3 last:border-0 last:pb-0">
              <span className="text-zinc-500 tracking-tighter">{n.tag}</span>
              <div className={`px-2 py-0.5 ${n.bg} border border-current opacity-60`}>
                <span className={`font-black ${n.color}`}>{n.status}</span>
              </div>
            </div>
          ))}
        </div>
      </TechCard>
      
      {/* Decorative Floating Elements */}
      <motion.div 
        animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] right-[-15%] w-12 h-12 border border-zinc-800 bg-zinc-950 flex items-center justify-center opacity-40 z-[2]"
      >
        <Lock size={16} className="text-zinc-700" />
      </motion.div>
    </motion.div>
  );
}

/**
 * Main Hero Section — Tilted bento-box dashboard presentation.
 */
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden bg-zinc-950">
      <HeroBackground />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* ── LEFT: Technical Copy Section ── */}
          <div className="lg:col-span-7 space-y-12">
            {/* System Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-4 px-5 py-2.5 bg-zinc-900/80 border border-zinc-800 backdrop-blur-md relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-brand-orange/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <div className="w-1.5 h-1.5 bg-brand-orange shadow-[0_0_8px_rgba(255,69,0,0.6)] animate-pulse"></div>
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-zinc-400">
                INDUSTRIAL_CORE_INIT // v2.0.4-STABLE
              </span>
            </motion.div>

            {/* Title Block */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-5xl lg:text-8xl font-black leading-[0.95] tracking-tight text-white uppercase italic"
              >
                Sync <span className="text-brand-blue not-italic underline decoration-8 decoration-zinc-900 underline-offset-[-10px]">Assets</span> <br />
                Into <span className="text-brand-orange not-italic">Intelligence</span>
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "60%" }}
                transition={{ delay: 0.5, duration: 1 }}
                className="h-[2px] bg-gradient-to-r from-brand-orange to-transparent"
              ></motion.div>
            </div>

            {/* Sub-Copy */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-zinc-500 leading-relaxed max-w-xl font-medium font-sans border-l-2 border-zinc-800 pl-6"
            >
              The technical knowledge copilot for heavy industry. Transform messy maintenance logs, SOPs, and reports into a structured Knowledge Graph. <span className="text-zinc-300">Ask anything, get certified answers.</span>
            </motion.p>

            {/* Action Matrix */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-5"
            >
              <button
                onClick={() => { window.location.hash = "#login"; }}
                className="group relative px-10 py-5 bg-white text-black font-mono font-black uppercase text-[13px] tracking-widest transition-all hover:bg-brand-orange hover:text-black active:scale-[0.98] shadow-[8px_8px_0_0_rgba(255,69,0,0.2)]"
              >
                EXEC_SYSTEM_START
                <div className="absolute top-0 right-0 w-2 h-2 bg-zinc-900 group-hover:bg-black transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 bg-zinc-900 group-hover:bg-black transition-colors"></div>
              </button>
              
              <button className="px-10 py-5 border border-zinc-800 text-zinc-400 font-mono font-black uppercase text-[11px] tracking-widest transition-all hover:bg-zinc-900 hover:text-white flex items-center gap-4 overflow-hidden relative group">
                <Play size={14} className="text-brand-blue group-hover:scale-125 transition-transform" /> 
                <span className="relative z-10 uppercase tracking-widest">View_System_Demo</span>
                <div className="absolute inset-0 bg-brand-blue/[0.03] translate-y-[100%] group-hover:translate-y-0 transition-transform"></div>
              </button>
            </motion.div>

            {/* Technical HUD Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-zinc-900"
            >
              {[
                { label: "AUTH_PROTOCOL", val: "FIPS-140-2" },
                { label: "RAG_ACCURACY", val: "99.8%" },
                { label: "GRAPH_NODES", val: "4.2M+" },
                { label: "SYNC_LATENCY", val: "12ms" },
              ].map(({ label, val }) => (
                <div key={label} className="space-y-1 group">
                  <p className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest group-hover:text-zinc-500 transition-colors">{label}</p>
                  <p className="text-xs font-mono font-bold text-zinc-400 tracking-tighter tabular-nums">{val}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Tilted Dashboard Layout ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden lg:block relative"
          >
            {/* Background Data Accent */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
            <FloatingDashboard />
            
            {/* Visual Deco: Grid Coordinates */}
            <div className="absolute -bottom-10 left-0 text-[7px] font-mono text-zinc-800 uppercase tracking-widest flex gap-4 pointer-events-none opacity-40">
              <span>LAT: 37.7749 // LNG: -122.4194</span>
              <span>NODE_STRENGTH: 0.982</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
