/**
 * UserMenu — avatar dropdown in the app navbar.
 * Shows user name/email and a Logout button.
 */

import { useState, useRef, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, User, ChevronDown, Shield } from "lucide-react";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    window.location.hash = "#landing";
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl
                   bg-slate-800/60 border border-slate-700/60 hover:border-violet-500/50
                   text-slate-200 text-sm font-medium transition-all duration-200
                   hover:bg-slate-700/60"
        aria-label="User menu"
        aria-expanded={open}
      >
        {/* Avatar */}
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500
                        flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {initials}
        </div>
        <span className="hidden sm:block max-w-[120px] truncate">{user.name}</span>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl
                        bg-slate-900/95 border border-slate-700/60 shadow-2xl shadow-black/50
                        backdrop-blur-xl overflow-hidden z-50
                        animate-[fadeSlideDown_0.15s_ease-out]">
          {/* User info */}
          <div className="px-4 py-3 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500
                              flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-slate-100 text-sm font-semibold truncate">{user.name}</p>
                <p className="text-slate-500 text-xs truncate">{user.email}</p>
              </div>
            </div>
            {user.role && (
              <div className="mt-2 flex items-center gap-1.5">
                <Shield size={11} className="text-violet-400" />
                <span className="text-xs text-violet-400 capitalize">{user.role}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-1.5">
            <button
              onClick={() => { setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl
                         text-slate-300 text-sm hover:bg-slate-800 hover:text-slate-100
                         transition-colors"
            >
              <User size={15} />
              Profile
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl
                         text-red-400 text-sm hover:bg-red-500/10 hover:text-red-300
                         transition-colors"
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
