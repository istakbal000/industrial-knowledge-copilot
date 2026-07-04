import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Activity } from "lucide-react";

/**
 * Navbar — Refined for Cyber Industrial Grid style.
 * Features technical accents and functional layout.
 */
const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#use-cases" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setVisible(y < lastY || y < 80);
      setLastY(y);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [lastY]);

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b
          ${scrolled
            ? "bg-zinc-950/90 backdrop-blur-md border-zinc-800 shadow-xl shadow-black/40"
            : "bg-transparent border-transparent"}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* ── Logo with Technical Brackets ── */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8 flex items-center justify-center border border-brand-orange/40 bg-zinc-900/50 transition-colors group-hover:border-brand-orange">
              <span className="text-lg">🏭</span>
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-brand-orange"></div>
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-brand-orange"></div>
            </div>
            <span className="font-mono font-black text-white text-[10px] tracking-[0.25em] uppercase">
              IND_KNOW <span className="text-brand-orange">COPILOT</span>
            </span>
          </a>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-all hover:bg-white/5 relative group"
              >
                {link.label}
                <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </a>
            ))}
          </nav>

          {/* ── Action Matrix ── */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 border-x border-zinc-800/50">
              <Activity size={10} className="text-emerald-500 animate-pulse" />
              <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest tabular-nums">System_Online</span>
            </div>
            
            <button
              onClick={() => { window.location.hash = "#login"; }}
              className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all active:scale-[0.98]"
            >
              Sign_In
            </button>
            
            <button
              onClick={() => { window.location.hash = "#login"; }}
              className="group relative px-6 py-2.5 bg-brand-orange border border-brand-orange text-[10px] font-mono font-bold uppercase tracking-widest text-black hover:bg-white hover:border-white transition-all shadow-[4px_4px_0_0_rgba(255,69,0,0.15)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Start_Init
            </button>
          </div>

          {/* ── Mobile Menu Toggle ── */}
          <button
            className="md:hidden p-2 text-zinc-500 hover:text-white transition-colors border border-transparent hover:border-zinc-800"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ── Mobile Menu Overlay ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-zinc-800 bg-zinc-950/98 backdrop-blur-xl"
            >
              <div className="px-6 py-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs font-mono font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-orange transition-colors"
                  >
                    // {link.label}
                  </a>
                ))}
                <div className="flex flex-col gap-3 pt-6 border-t border-zinc-900">
                  <button
                    onClick={() => { window.location.hash = "#login"; setMobileOpen(false); }}
                    className="w-full py-4 border border-zinc-800 font-mono text-[11px] font-black uppercase tracking-widest text-zinc-400"
                  >
                    SIGN_IN_PROTOCOL
                  </button>
                  <button
                    onClick={() => { window.location.hash = "#login"; setMobileOpen(false); }}
                    className="w-full py-4 bg-brand-orange font-mono text-[11px] font-black uppercase tracking-widest text-black shadow-[4px_4px_0_0_rgba(255,69,0,0.2)]"
                  >
                    START_INITIALIZATION
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
}
