/**
 * FAQ — Accordion section.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How secure is my industrial data?",
    a: "We use enterprise-grade AES-256 encryption at rest and TLS 1.3 in transit. Our infrastructure is SOC 2 Type II compliant, and your data is never used to train public LLM models. For enterprise plans, we offer on-premise or VPC deployments.",
  },
  {
    q: "What document formats do you support?",
    a: "Our ingestion engine supports PDF (including scanned documents via OCR), Excel (XLSX, XLS), Word (DOCX), plain text, and image formats (JPG, PNG).",
  },
  {
    q: "Do I need technical expertise to use IKCopilot?",
    a: "Not at all. The interface is designed to be as simple as chatting with a colleague. If you can type a question, you can extract insights from your most complex technical manuals.",
  },
  {
    q: "How does the compliance gap detection work?",
    a: "You specify a regulatory framework (like ISO 55001). The AI crosses-references all maintenance logs and SOPs associated with a piece of equipment against the framework's requirements, highlighting missing documentation or overdue procedures.",
  },
  {
    q: "Can I integrate this with my existing CMMS?",
    a: "Yes, our Professional and Enterprise plans include full REST API access, allowing you to embed the RAG query engine and knowledge graphs directly into SAP, IBM Maximo, or custom portals.",
  },
];

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors">
          {faq.q}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/5 
                         transition-transform duration-300 ${isOpen ? 'rotate-180 bg-violet-500/20 text-violet-400' : 'text-slate-400'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed pr-12">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-32">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg">Everything you need to know about the product and billing.</p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-slate-900/30 p-2 md:p-8">
          {FAQS.map((faq, i) => (
            <FAQItem 
              key={i} 
              faq={faq} 
              isOpen={openIndex === i} 
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
