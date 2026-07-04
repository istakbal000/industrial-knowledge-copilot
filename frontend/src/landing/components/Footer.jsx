/**
 * Footer — 4 columns + newsletter.
 */

import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 
                              flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                IKCopilot
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              The AI-powered knowledge engine for heavy industry. Transform your maintenance logs, 
              inspection reports, and SOPs into actionable intelligence.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">X / Twitter</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Knowledge Graph</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Compliance Audit</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Help Center</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Security</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-violet-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2026 Industrial Knowledge Copilot. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-sm text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
