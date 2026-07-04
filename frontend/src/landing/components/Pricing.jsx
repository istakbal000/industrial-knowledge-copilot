/**
 * Pricing — Monthly/Yearly toggle with 3 tiers.
 */

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    desc: "For small facilities just getting started with AI.",
    monthly: 499,
    yearly: 399,
    highlight: false,
    features: [
      "Up to 10,000 document pages",
      "Standard RAG Query Engine",
      "Basic Knowledge Graph",
      "Email support (48hr SLA)",
      "Single facility license",
    ],
  },
  {
    name: "Professional",
    desc: "For multi-site operations needing compliance tools.",
    monthly: 999,
    yearly: 799,
    highlight: true,
    features: [
      "Up to 100,000 document pages",
      "Advanced RAG + Reasoning",
      "Full Knowledge Graph + Export",
      "Automated Compliance Gap Detection",
      "Priority support (4hr SLA)",
      "Up to 5 facilities",
    ],
  },
  {
    name: "Enterprise",
    desc: "Custom deployment for global industrial fleets.",
    monthly: "Custom",
    yearly: "Custom",
    highlight: false,
    features: [
      "Unlimited documents",
      "On-premise deployment option",
      "Custom compliance frameworks",
      "Dedicated account manager",
      "24/7 Phone support (1hr SLA)",
      "Unlimited facilities",
      "Full API access",
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="pricing" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />
      
      <div className="relative max-w-[1200px] mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Simple, predictable pricing</h2>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-sm ${!yearly ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className="relative w-14 h-7 rounded-full bg-slate-800 border border-white/10 flex items-center px-1"
            >
              <motion.div
                layout
                className="w-5 h-5 rounded-full bg-violet-500"
                animate={{ x: yearly ? 26 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm ${yearly ? 'text-white' : 'text-slate-400'} flex items-center gap-2`}>
              Yearly <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {TIERS.map((tier, i) => {
            const price = yearly ? tier.yearly : tier.monthly;
            const isCustom = price === "Custom";

            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                className={`relative rounded-3xl p-8 ${
                  tier.highlight 
                    ? 'bg-slate-900 border border-violet-500 shadow-2xl shadow-violet-900/30 lg:scale-105 z-10' 
                    : 'bg-slate-900/50 border border-white/5 backdrop-blur-sm'
                }`}
              >
                {tier.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 
                                bg-gradient-to-r from-violet-600 to-indigo-600 text-white 
                                text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-sm text-slate-400 h-10 mb-6">{tier.desc}</p>

                <div className="mb-8">
                  {isCustom ? (
                    <span className="text-4xl font-bold text-white">Let's talk</span>
                  ) : (
                    <>
                      <span className="text-4xl font-bold text-white">${price}</span>
                      <span className="text-slate-400 text-sm">/mo</span>
                    </>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 mb-8 ${
                    tier.highlight
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-violet-500/30'
                      : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                  onClick={() => { window.location.hash = "#login"; }}
                >
                  {isCustom ? "Contact Sales" : "Get Started"}
                </button>

                <ul className="space-y-4">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-3">
                      <Check size={18} className="text-violet-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
