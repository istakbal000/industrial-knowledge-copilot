/**
 * Testimonials — Auto-scrolling carousel of glass cards.
 */

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Plant Manager",
    company: "Global Manufacturing Corp",
    img: "SJ",
    bg: "#7C3AED",
    text: "IKCopilot completely changed how we handle maintenance. What used to take hours of digging through binders now takes seconds via the chat interface. It's like having our most experienced engineer available 24/7.",
  },
  {
    name: "David Chen",
    role: "Compliance Officer",
    company: "Nexus Energy",
    img: "DC",
    bg: "#2563EB",
    text: "The automated gap detection feature caught three missing safety logs right before our OSHA audit. That alone saved us tens of thousands in potential fines. Incredibly powerful tool.",
  },
  {
    name: "Elena Rodriguez",
    role: "VP of Operations",
    company: "Stellar Logistics",
    img: "ER",
    bg: "#06B6D4",
    text: "We integrated the API into our existing CMMS in under a week. The knowledge graph is mind-blowing — we can finally see how specific procedures connect to historical equipment failures.",
  },
  {
    name: "Marcus Thorne",
    role: "Lead Engineer",
    company: "Apex Heavy Industries",
    img: "MT",
    bg: "#D97706",
    text: "I was skeptical about AI hallucinating maintenance specs, but the source citations give me 100% confidence. It directly highlights the exact paragraph in our PDFs.",
  },
];

function TestimonialCard({ item }) {
  return (
    <div className="w-[400px] flex-shrink-0 px-3">
      <div className="h-full rounded-2xl bg-slate-900/40 border border-white/8 backdrop-blur-md p-8 flex flex-col">
        <div className="flex text-amber-400 text-sm mb-6">
          {"★★★★★"}
        </div>
        
        <p className="text-slate-300 text-base leading-relaxed mb-8 flex-1">
          "{item.text}"
        </p>
        
        <div className="flex items-center gap-4 mt-auto">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: item.bg }}
          >
            {item.img}
          </div>
          <div>
            <h4 className="text-white font-semibold">{item.name}</h4>
            <p className="text-slate-400 text-xs mt-0.5">{item.role}, {item.company}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Gradients to mask edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#09090B] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#09090B] to-transparent z-10" />

      <div className="text-center mb-16 relative z-20">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">Trusted by the best</h2>
      </div>

      {/* CSS Carousel */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-400px * 4)); }
        }
        .carousel-track {
          display: flex;
          width: calc(400px * 8);
          animation: scroll-left 40s linear infinite;
        }
        .carousel-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="carousel-track">
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <TestimonialCard key={i} item={t} />
        ))}
      </div>
    </section>
  );
}
