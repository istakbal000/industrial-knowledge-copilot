import { motion } from "framer-motion";

/**
 * TrustedBy — Technical marquee for industrial partners.
 * Features monochromatic logo styling with technical font choice.
 */
const COMPANIES = [
  "SHELL", "SIEMENS", "HONEYWELL", "ABB", "SCHNEIDER_ELECTRIC",
  "EMERSON", "GE_INDUSTRIAL", "YOKOGAWA", "ROCKWELL", "BOSCH",
  "3M", "CATERPILLAR", "CHEVRON", "BP", "TOTALENERGIES",
];

function LogoItem({ name }) {
  return (
    <div className="flex-shrink-0 px-10 flex items-center group cursor-default">
      <span
        className="text-zinc-600 group-hover:text-white font-mono font-black text-[10px]
                   tracking-[0.2em] transition-all duration-300 whitespace-nowrap
                   group-hover:drop-shadow-[0_0_8px_rgba(255,69,0,0.4)]"
      >
        {name}
      </span>
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="py-16 border-y border-zinc-900 overflow-hidden relative bg-zinc-950/50 font-mono">
      {/* Structural Fade edges for smooth marquee entrance/exit */}
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-zinc-950 to-transparent z-10" />

      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="w-8 h-px bg-zinc-800"></div>
          <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-[0.4em]">
            TRUSTED_OPERATIONAL_PARTNERS
          </p>
          <div className="w-8 h-px bg-zinc-800"></div>
        </div>
      </div>

      {/* ── Marquee Track ── */}
      <div className="flex overflow-hidden">
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .marquee-track {
            animation: marquee 40s linear infinite;
            display: flex;
            width: fit-content;
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="marquee-track">
          {[...COMPANIES, ...COMPANIES].map((name, i) => (
            <LogoItem key={i} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
