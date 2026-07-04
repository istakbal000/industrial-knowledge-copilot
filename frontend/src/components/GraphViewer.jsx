import { useState } from "react";
import { getGraphHtmlUrl } from "../api";

/**
 * GraphViewer — embeds the Pyvis interactive HTML graph in an iframe.
 * User types an equipment ID and clicks "Load Graph" to fetch the
 * server-rendered visualization. Refined for Cyber Industrial Grid.
 */
export default function GraphViewer({ equipmentId, setEquipmentId }) {
  const [iframeSrc, setIframeSrc] = useState("");
  const [loading, setLoading] = useState(false);

  const loadGraph = () => {
    if (!equipmentId.trim()) return;
    setLoading(true);
    // Point the iframe at the Pyvis HTML endpoint
    setIframeSrc(getGraphHtmlUrl(equipmentId.trim()));
    // Give it a moment, then clear loading
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="flex flex-col h-full font-mono">
      {/* ── Control Console ── */}
      <div className="flex gap-px bg-zinc-800 border border-zinc-800 mb-4 p-px shadow-[0_4px_20px_-10px_rgba(0,0,0,0.5)]">
        <div className="flex items-center px-4 bg-black/20 text-[9px] text-zinc-500 uppercase tracking-widest border-r border-zinc-800 pointer-events-none">
          Target_ID
        </div>
        <input
          value={equipmentId}
          onChange={(e) => setEquipmentId(e.target.value)}
          placeholder="e.g. Pump-204"
          className="flex-1 bg-zinc-950 px-4 py-2.5 text-xs text-brand-blue placeholder:text-zinc-700 outline-none
                     focus:bg-zinc-900/50 transition-all font-mono"
        />
        <button
          onClick={loadGraph}
          disabled={!equipmentId.trim()}
          className="bg-zinc-950 px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white
                     hover:bg-brand-blue hover:text-black disabled:opacity-20 transition-all border-l border-zinc-800 active:scale-[0.98]"
        >
          Load_Viz
        </button>
      </div>

      {/* ── Inset Graph Container ── */}
      <div className="flex-1 border border-zinc-800 bg-black relative group overflow-hidden">
        {/* Decorative Inner Shadow for Depth */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] z-10"></div>
        
        {!iframeSrc && (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600 text-[10px] gap-6 uppercase tracking-[0.2em] opacity-40">
            <div className="relative">
              <span className="text-4xl filter grayscale">🔗</span>
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t border-r border-zinc-800"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b border-l border-zinc-800"></div>
            </div>
            <div className="text-center">
              <p>Initialize Knowledge Map Sequence</p>
              <p className="mt-1 text-[8px] opacity-60 italic">Waiting for target association...</p>
            </div>
          </div>
        )}
        
        {iframeSrc && (
          <>
            {loading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-950/80 backdrop-blur-sm">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 border-2 border-brand-blue/10 border-t-brand-blue animate-spin"></div>
                  <div className="absolute inset-2 border border-brand-orange/20 border-b-brand-orange animate-[spin_2s_linear_infinite_reverse]"></div>
                </div>
                <span className="mt-6 text-[9px] font-mono text-brand-blue uppercase tracking-[0.3em] animate-pulse">Syncing_Nodes...</span>
              </div>
            )}
            <iframe
              src={iframeSrc}
              title="Knowledge Graph"
              className="w-full h-full border-0 relative z-0"
              sandbox="allow-scripts allow-same-origin"
            />
            
            {/* Functional Status HUD (Aesthetic) */}
            {!loading && (
              <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-1 pointer-events-none">
                <div className="bg-zinc-900/80 border border-zinc-800 px-3 py-1 text-[8px] text-zinc-500 uppercase tracking-widest backdrop-blur-md flex items-center gap-2">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                  Stream: <span className="text-white">Active</span>
                </div>
                <div className="bg-zinc-900/80 border border-zinc-800 px-2 py-0.5 text-[7px] text-zinc-600 uppercase tracking-tighter backdrop-blur-md">
                  ID: {equipmentId.toUpperCase()}
                </div>
              </div>
            )}
          </>
        )}
        
        {/* Subtle Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%] z-10 opacity-20"></div>
      </div>
    </div>
  );
}
