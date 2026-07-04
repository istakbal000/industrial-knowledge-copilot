import { useState, useRef, useCallback } from "react";
import { ingestFile, deleteFile } from "../api";

/**
 * UploadZone — drag-and-drop + click-to-browse file upload component.
 * Refined for Cyber Industrial Grid style with bento-box feel.
 */
export default function UploadZone() {
  const [files, setFiles] = useState([]); // { name, status, info }
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = useCallback(async (fileList) => {
    for (const file of fileList) {
      const entry = { name: file.name, status: "uploading", info: null };
      setFiles((prev) => [...prev, entry]);

      try {
        const result = await ingestFile(file);
        setFiles((prev) =>
          prev.map((f) =>
            f.name === file.name && f.status === "uploading"
              ? { ...f, status: "done", info: result }
              : f
          )
        );
      } catch (err) {
        setFiles((prev) =>
          prev.map((f) =>
            f.name === file.name && f.status === "uploading"
              ? { ...f, status: "error", info: err.message }
              : f
          )
        );
      }
    }
  }, []);

  const removeFile = useCallback(async (index) => {
    const file = files[index];
    if (file.status === "error") {
      setFiles((prev) => prev.filter((_, i) => i !== index));
      return;
    }
    setFiles((prev) =>
      prev.map((f, i) => (i === index ? { ...f, status: "deleting" } : f))
    );
    try {
      await deleteFile(file.name);
    } catch (_) {
      // Graceful removal
    }
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, [files]);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* ── Technical Drop Zone ── */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          relative cursor-pointer border py-8 flex flex-col items-center justify-center
          transition-all duration-300 group
          ${dragging
            ? "border-brand-blue bg-brand-blue/5 scale-[1.01]"
            : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/60"}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.xlsx,.xls,.png,.jpg,.jpeg"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        
        {/* Decorative Technical Brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-zinc-700 group-hover:border-brand-blue/50 transition-colors"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-zinc-700 group-hover:border-brand-blue/50 transition-colors"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-zinc-700 group-hover:border-brand-blue/50 transition-colors"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-zinc-700 group-hover:border-brand-blue/50 transition-colors"></div>

        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <span className={`text-2xl transition-all duration-300 ${dragging ? "scale-125 -translate-y-1" : "group-hover:-translate-y-0.5 opacity-60"}`}>
              {dragging ? "📥" : "📄"}
            </span>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 group-hover:text-zinc-200 transition-colors">
              {dragging ? "// RELEASE_TO_SYNC" : "[ + DROP_FILES_HERE ]"}
            </p>
            <p className="text-[8px] text-zinc-600 uppercase mt-1 tracking-widest font-mono">
              PDF • EXCEL • SCANNED_IMAGES // AUTO_INDEX
            </p>
          </div>
        </div>
      </div>

      {/* ── Industrial File List ── */}
      {files.length > 0 && (
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
          {files.map((f, i) => (
            <div
              key={i}
              className="group flex items-center gap-3 border border-zinc-900 bg-zinc-900/30 px-3 py-2 transition-colors hover:border-zinc-800"
            >
              {/* Status Indicator Dot */}
              <div className="flex items-center justify-center w-4">
                {f.status === "uploading" && (
                  <div className="w-1.5 h-1.5 bg-brand-orange animate-pulse"></div>
                )}
                {f.status === "done" && (
                  <div className="w-1.5 h-1.5 bg-brand-blue shadow-[0_0_4px_rgba(30,144,255,0.6)]"></div>
                )}
                {f.status === "error" && (
                  <div className="w-1.5 h-1.5 bg-red-500"></div>
                )}
                {f.status === "deleting" && (
                  <div className="w-1.5 h-1.5 bg-zinc-600 animate-ping"></div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-4">
                  <span className="truncate text-[10px] font-bold uppercase tracking-tight text-zinc-300">
                    {f.name}
                  </span>
                  {f.status === "done" && f.info && (
                    <span className="text-[8px] text-brand-blue/60 font-mono whitespace-nowrap">
                      // {f.info.chunks_processed} CHUNKS_SYNCED
                    </span>
                  )}
                  {f.status === "error" && (
                    <span className="text-[8px] text-red-500/60 font-mono truncate max-w-[100px]">
                      // ERR: {String(f.info).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>

              {/* Technical Action Button */}
              <button
                onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                disabled={f.status === "uploading" || f.status === "deleting"}
                className={`
                  w-6 h-6 flex items-center justify-center transition-all border border-transparent
                  ${f.status === "uploading" || f.status === "deleting"
                    ? "opacity-20 cursor-not-allowed"
                    : "text-zinc-600 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20"}
                `}
              >
                <span className="text-xs">🗑️</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
