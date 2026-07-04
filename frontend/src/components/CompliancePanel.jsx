import { useState } from "react";
import { checkCompliance } from "../api";

/**
 * Technical severity mapping for compliance indicators.
 */
const SEVERITY = {
  HIGH:   { dot: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]", text: "text-red-400", border: "border-red-500/30", bg: "bg-red-500/5" },
  MEDIUM: { dot: "bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]", text: "text-yellow-400", border: "border-yellow-500/30", bg: "bg-yellow-500/5" },
  LOW:    { dot: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]", text: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-500/5" },
};

/**
 * CompliancePanel — runs a technical audit for a given equipment ID
 * and displays results in a high-density data table format.
 */
export default function CompliancePanel({ equipmentId }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const runCheck = async () => {
    if (!equipmentId.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await checkCompliance(equipmentId.trim());
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans">
      {/* ── Audit Command Console ── */}
      <div className="flex gap-px bg-zinc-800 border border-zinc-800 mb-6 p-px">
        <button
          onClick={runCheck}
          disabled={loading || !equipmentId.trim()}
          className="flex-1 bg-zinc-950 px-6 py-3 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white
                     hover:bg-brand-orange hover:text-black disabled:opacity-30 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
        >
          {loading ? (
            <>
              <span className="w-1.5 h-1.5 bg-current animate-ping"></span>
              ANALYZING_COMPLIANCE...
            </>
          ) : (
            <>
              <span className="opacity-60 group-hover:rotate-12 transition-transform">🛡️</span>
              RUN_COMPLIANCE_AUDIT // {equipmentId || "UNDEFINED"}
            </>
          )}
        </button>
      </div>

      {/* ── Error Terminal ── */}
      {error && (
        <div className="border-l-2 border-red-500 bg-red-500/5 p-4 mb-6">
          <p className="text-[10px] font-mono font-bold text-red-500 uppercase mb-1 tracking-tighter">ERR_AUDIT_FAULT</p>
          <p className="text-sm text-red-400/80">{error}</p>
        </div>
      )}

      {/* ── Audit Report Container ── */}
      {result && (
        <div className="space-y-6 animate-[fadeSlideIn_0.3s_ease-out]">
          
          {/* Summary Report Block */}
          <div className="border border-zinc-800 bg-zinc-900/40 p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-brand-blue/60"></div>
            <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-3">
              AUDIT_SUMMARY_REPORT
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed italic border-l border-zinc-800/50 pl-4 py-1">
              {result.summary}
            </p>
          </div>

          {/* Technical Gaps Matrix */}
          <div className="space-y-px bg-zinc-800 border border-zinc-800">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-px px-4 py-2 border-b border-zinc-800 text-[8px] font-mono font-bold text-zinc-600 uppercase tracking-widest bg-zinc-950">
              <div className="col-span-2">Severity</div>
              <div className="col-span-3 border-l border-zinc-800 pl-4">Regulation</div>
              <div className="col-span-7 border-l border-zinc-800 pl-4">Description // Procedure</div>
            </div>
            
            {result.gaps && result.gaps.length > 0 ? (
              result.gaps.map((gap, i) => {
                const sev = SEVERITY[gap.severity] || SEVERITY.LOW;
                return (
                  <div
                    key={i}
                    className={`grid grid-cols-12 gap-4 items-start p-4 transition-colors hover:bg-white/[0.02] ${sev.bg}`}
                  >
                    {/* Severity Indicator */}
                    <div className="col-span-2 flex items-center gap-2 mt-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${sev.dot}`}></div>
                      <span className={`text-[9px] font-mono font-black uppercase tracking-tighter ${sev.text}`}>
                        {gap.severity}
                      </span>
                    </div>
                    
                    {/* Regulation ID */}
                    <div className="col-span-3">
                      <span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-950/80 border border-zinc-800 px-2 py-0.5 block truncate tracking-tighter">
                        {gap.regulation || "N/A"}
                      </span>
                    </div>
                    
                    {/* Description & Action Sequence */}
                    <div className="col-span-7 space-y-2">
                      <p className="text-[11px] text-zinc-300 leading-snug">
                        {gap.description}
                      </p>
                      {gap.procedure && (
                        <div className="flex items-center gap-2 text-[9px] font-mono text-zinc-600 bg-black/20 p-1.5 border-l border-zinc-800 border-dashed">
                          <span className="text-brand-orange select-none">$</span>
                          <span className="opacity-60">REF_PROC:</span> {gap.procedure}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-12 border border-dashed border-zinc-800 bg-emerald-500/[0.02] col-span-12">
                <div className="w-12 h-12 rounded-full border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-500 animate-pulse text-xl">
                  ✓
                </div>
                <p className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest">
                  ALL_SYSTEMS_COMPLIANT
                </p>
                <p className="text-[9px] text-zinc-600 uppercase mt-1">No critical deviations detected in current sequence.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
