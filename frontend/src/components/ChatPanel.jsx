import { useState, useRef, useEffect } from "react";
import { queryKnowledgeBase } from "../api";

/**
 * ChatPanel — the main Q&A interface.
 * Renders a sequential terminal-style output blocks.
 * Each AI answer shows inline citations as functional source tags.
 */
export default function ChatPanel() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const q = input.trim();
    if (!q || loading) return;

    // Optimistic user message with technical timestamp
    setMessages((prev) => [
      ...prev, 
      { 
        role: "user", 
        content: q, 
        timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
      }
    ]);
    setInput("");
    setLoading(true);

    try {
      const data = await queryKnowledgeBase(q);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          sources: data.sources || [],
          timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { 
          role: "assistant", 
          content: `ERR_SYSTEM_FAULT: ${err.message}`, 
          sources: [], 
          timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full font-sans">
      {/* ── Messages Viewport ── */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2 scrollbar-thin">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600 text-[10px] gap-6 font-mono uppercase tracking-[0.25em]">
            <div className="relative group">
              <div className="w-12 h-12 border border-zinc-800 flex items-center justify-center transition-colors group-hover:border-brand-blue/50">
                <span className="text-2xl group-hover:scale-110 transition-transform">⚙️</span>
              </div>
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-zinc-700"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-zinc-700"></div>
            </div>
            <div className="text-center space-y-1">
              <p className="text-zinc-500">Awaiting user input sequence</p>
              <p className="text-[8px] tracking-widest opacity-50 underline decoration-zinc-800 underline-offset-4">
                Industrial Knowledge Base // v2.0
              </p>
            </div>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`group py-5 px-4 border-b border-zinc-900 transition-colors
              ${msg.role === "user" ? "bg-white/[0.01]" : "bg-transparent"}`}
          >
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-1 w-12 shrink-0">
                <div className={`text-[9px] font-mono font-black uppercase tracking-tighter text-center
                  ${msg.role === "user" ? "text-brand-orange" : "text-brand-blue"}`}>
                  {msg.role === "user" ? "USR" : "SYS"}
                </div>
                <div className="w-[1px] h-4 bg-zinc-800"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-widest
                    ${msg.role === "user" ? "text-zinc-500" : "text-brand-blue"}`}>
                    {msg.role === "user" ? "// Query Sequence" : "// Analysis Result"}
                  </span>
                  <span className="text-[8px] font-mono text-zinc-600 tabular-nums">[{msg.timestamp}]</span>
                </div>
                <div className="text-[13px] text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap break-words">
                  {msg.content}
                </div>

                {/* Industrial Source Tags */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {[...new Map(msg.sources.map((s) => [s.source_filename, s])).values()].map(
                      (src, j) => (
                        <div
                          key={j}
                          className="group/chip flex items-center bg-zinc-900/50 border border-zinc-800 px-2 py-1 transition-all hover:border-brand-blue/30"
                        >
                          <span className="text-[10px] text-zinc-500 mr-2 opacity-50">📎</span>
                          <span className="text-[9px] font-mono text-zinc-400 group-hover/chip:text-brand-blue transition-colors">
                            {src.source_filename}
                          </span>
                          {src.doc_type && (
                            <span className="ml-2 pl-2 border-l border-zinc-800 text-[8px] font-mono text-zinc-600 uppercase tracking-tighter">
                              {src.doc_type}
                            </span>
                          )}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="p-5 flex items-start gap-4 border-b border-zinc-900 border-l-2 border-l-brand-blue/50 animate-terminal-cursor">
            <div className="w-12 text-[9px] font-mono font-black text-brand-blue uppercase text-center shrink-0">SYS</div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase animate-pulse">Processing context...</span>
              <div className="flex gap-1.5 h-1 items-center">
                <div className="w-1 h-1 bg-brand-blue animate-[bounce_1s_infinite]"></div>
                <div className="w-1 h-1 bg-brand-blue animate-[bounce_1s_infinite_0.2s]"></div>
                <div className="w-1 h-1 bg-brand-blue animate-[bounce_1s_infinite_0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Terminal Input Segment ── */}
      <div className="mt-4 group">
        <div className="flex items-center gap-2 mb-1.5 px-1">
          <div className="w-1 h-1 bg-brand-orange animate-pulse"></div>
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Ready // Input Sequence Required</span>
        </div>
        <div className="flex items-stretch bg-zinc-900 border border-zinc-800 group-focus-within:border-brand-orange/40 transition-colors">
          <div className="flex items-center px-4 border-r border-zinc-800 bg-black/20 font-mono text-[10px] text-zinc-600">
            $
          </div>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="TYPE_QUERY_HERE..."
            className="flex-1 bg-transparent px-4 py-3.5 font-mono text-xs text-brand-orange placeholder:text-zinc-700 outline-none w-full"
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="bg-zinc-800 px-6 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400
                       hover:bg-brand-orange hover:text-black disabled:opacity-30 disabled:hover:bg-zinc-800 disabled:hover:text-zinc-400 transition-all border-l border-zinc-700"
          >
            EXEC
          </button>
        </div>
      </div>
    </div>
  );
}
