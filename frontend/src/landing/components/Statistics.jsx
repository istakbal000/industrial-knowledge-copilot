/**
 * Statistics — Animated counter section.
 */

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function useCounter(target, duration = 2000, inView) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

function StatItem({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(stat.value, 2200, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="text-center group"
    >
      <div
        className="text-5xl lg:text-6xl font-bold mb-2 bg-gradient-to-r from-violet-400 to-indigo-400
                   bg-clip-text text-transparent"
      >
        {stat.prefix}{count.toLocaleString()}{stat.suffix}
      </div>
      <p className="text-slate-400 text-lg font-medium">{stat.label}</p>
      <p className="text-slate-600 text-sm mt-1">{stat.sub}</p>
    </motion.div>
  );
}

const STATS = [
  { value: 150,    prefix: "",  suffix: "+",   label: "Countries", sub: "Global industrial reach" },
  { value: 500000, prefix: "",  suffix: "+",   label: "Users",     sub: "Active engineers & technicians" },
  { value: 9999,   prefix: "",  suffix: "%",   label: "Uptime",    sub: "Enterprise SLA guaranteed", format: (v) => (v / 100).toFixed(2) },
  { value: 10,     prefix: "",  suffix: "M+",  label: "API Calls", sub: "Processed every day" },
];

export default function Statistics() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-950/20 via-indigo-950/20 to-violet-950/20" />
      <div className="absolute inset-0 border-y border-white/5" />

      <div className="relative max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map((s, i) => (
            <StatItem key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
