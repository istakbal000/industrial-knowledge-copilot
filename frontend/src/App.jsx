import { useState } from "react";
import UploadZone from "./components/UploadZone";
import ChatPanel from "./components/ChatPanel";
import GraphViewer from "./components/GraphViewer";
import CompliancePanel from "./components/CompliancePanel";
import UserMenu from "./components/UserMenu";
import ProtectedRoute from "./components/ProtectedRoute";

/**
 * App — two-panel layout for the Industrial Knowledge Copilot.
 * Wrapped in ProtectedRoute — only accessible when authenticated.
 *
 * Left panel  : Upload zone + Chat (Q&A with citations)
 * Right panel : Knowledge graph viewer + Compliance check
 */
function AppContent() {
  const [equipmentId, setEquipmentId] = useState("Pump-204");
  const [activeRightTab, setActiveRightTab] = useState("graph"); // "graph" | "compliance"

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 font-sans industrial-grid selection:bg-brand-orange/30 flex flex-col">
      {/* ───────── Functional Header ───────── */}
      <header className="border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md z-50">
        <div className="mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 flex items-center justify-center border border-brand-orange/40 bg-zinc-900/50">
                <span className="text-lg">🏭</span>
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-brand-orange"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-brand-orange"></div>
              </div>
              <div>
                <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-white">
                  Industrial <span className="text-brand-orange">Copilot</span>
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                    v2.0.4-stable // system: ready
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* System Status Readouts */}
            <div className="hidden xl:flex items-center gap-8 font-mono text-[9px] text-zinc-600 uppercase tracking-tighter border-x border-zinc-800/50 px-8">
              <div className="flex flex-col">
                <span className="text-zinc-500">Latency</span>
                <span className="text-white">42ms</span>
              </div>
              <div className="flex flex-col">
                <span className="text-zinc-500">Uptime</span>
                <span className="text-white">99.9%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-zinc-500">Security</span>
                <span className="text-emerald-500">Active</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-zinc-600 hidden sm:block uppercase tracking-tight">
                Ref: ET AI Hackathon 2026
              </span>
              <UserMenu />
            </div>
          </div>
        </div>
      </header>

      {/* ───────── Main Bento Grid ───────── */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-t border-zinc-800">
        
        {/* ════ Left Panel: Ingestion & Chat ════ */}
        <section className="lg:col-span-5 xl:col-span-4 border-r border-zinc-800 flex flex-col min-h-0 bg-zinc-900/10">
          
          {/* Section 01: Upload Zone */}
          <div className="flex flex-col border-b border-zinc-800">
            <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/40 border-b border-zinc-800/50">
              <h2 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <span className="text-brand-blue">[01]</span> Document Ingestion
              </h2>
              <span className="text-[9px] font-mono text-zinc-600">ID: UP-SYNC-001</span>
            </div>
            <div className="p-4">
              <UploadZone />
            </div>
          </div>
          
          {/* Section 02: Knowledge Chat */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/40 border-b border-zinc-800/50">
              <h2 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <span className="text-brand-orange">[02]</span> Knowledge Chat
              </h2>
              <span className="text-[9px] font-mono text-zinc-600">ID: RAG-GPT-v4</span>
            </div>
            <div className="flex-1 min-h-0 p-4 relative flex flex-col">
              {/* Decorative Corner Accents */}
              <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-[0.03]">
                <div className="absolute top-4 right-4 w-full h-full border-t border-r border-white"></div>
              </div>
              <ChatPanel />
            </div>
          </div>
        </section>

        {/* ════ Right Panel: Visualizations ════ */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col min-h-0 bg-black/10">
          
          {/* Tab Navigation Segment */}
          <div className="flex items-center justify-between bg-zinc-900/30 border-b border-zinc-800">
            <div className="flex">
              <button
                onClick={() => setActiveRightTab("graph")}
                className={`group relative px-6 py-3 text-[10px] font-mono uppercase tracking-[0.2em] transition-all
                  ${activeRightTab === "graph"
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Knowledge Graph
                {activeRightTab === "graph" && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-blue shadow-[0_0_8px_rgba(30,144,255,0.4)]"></div>
                )}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-zinc-800"></div>
              </button>
              <button
                onClick={() => setActiveRightTab("compliance")}
                className={`group relative px-6 py-3 text-[10px] font-mono uppercase tracking-[0.2em] transition-all
                  ${activeRightTab === "compliance"
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Compliance Check
                {activeRightTab === "compliance" && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-orange shadow-[0_0_8px_rgba(255,69,0,0.4)]"></div>
                )}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-zinc-800"></div>
              </button>
            </div>
            
            <div className="px-6 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(30,144,255,0.6)]"></div>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Live Viz</span>
              </div>
            </div>
          </div>

          {/* Visualization Content Area */}
          <div className="flex-1 min-h-0 p-6 relative">
            {/* Subtle Background Grid Accent */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{backgroundImage: 'radial-gradient(white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
            
            <div className="h-full relative z-10">
              {activeRightTab === "graph" && (
                <GraphViewer equipmentId={equipmentId} setEquipmentId={setEquipmentId} />
              )}
              {activeRightTab === "compliance" && (
                <CompliancePanel equipmentId={equipmentId} />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ProtectedRoute>
      <AppContent />
    </ProtectedRoute>
  );
}
