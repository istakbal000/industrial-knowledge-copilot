/**
 * AuthPage — Premium Login + Register page with JWT auth.
 * Toggles between Login and Register tabs.
 * Uses the global AuthContext to handle token storage.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, Zap, ArrowRight, AlertCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

// ── Floating orb background ────────────────────────────────────────────────
function AuthBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base */}
      <div className="absolute inset-0 bg-[#09090B]" />
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full
                      bg-violet-600/20 blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full
                      bg-indigo-600/20 blur-[100px] animate-pulse"
           style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full
                      bg-cyan-500/10 blur-[80px] animate-pulse"
           style={{ animationDelay: "3s" }} />
    </div>
  );
}

// ── Reusable Input field ──────────────────────────────────────────────────────
function InputField({ icon: Icon, type, placeholder, value, onChange, extra }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
        <Icon size={16} className="text-slate-500 group-focus-within:text-violet-400 transition-colors" />
      </div>
      <input
        type={isPass ? (show ? "text" : "password") : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={isPass ? "current-password" : type === "email" ? "email" : "name"}
        required
        className="w-full pl-10 pr-10 py-3 rounded-xl text-sm
                   bg-slate-800/60 border border-slate-700/60
                   text-slate-100 placeholder-slate-500
                   outline-none transition-all duration-200
                   focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20
                   hover:border-slate-600"
        {...extra}
      />
      {isPass && (
        <button
          type="button"
          onClick={() => setShow((p) => !p)}
          className="absolute inset-y-0 right-3.5 flex items-center text-slate-500
                     hover:text-slate-300 transition-colors"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      )}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function AuthPage() {
  const { login, register, loading, error } = useAuth();
  const [tab, setTab] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [localError, setLocalError] = useState("");

  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    setLocalError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    try {
      if (tab === "login") {
        await login(form.email, form.password);
      } else {
        if (!form.name.trim()) { setLocalError("Name is required"); return; }
        await register(form.name, form.email, form.password);
      }
      // Redirect to app on success
      window.location.hash = "#app";
    } catch (err) {
      setLocalError(err.message);
    }
  };

  const displayError = localError || error;

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <AuthBackground />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Card */}
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80
                        backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden">
          {/* Top gradient bar */}
          <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500" />

          <div className="p-8">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600
                              flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <span className="text-white font-bold text-sm tracking-tight">
                  Industrial Knowledge Copilot
                </span>
                <p className="text-slate-500 text-xs">AI-Powered Asset Intelligence</p>
              </div>
            </div>

            {/* Tab switcher */}
            <div className="flex bg-slate-800/50 rounded-xl p-1 mb-6 border border-slate-700/40">
              {["login", "register"].map((t) => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setLocalError(""); }}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${tab === t
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                      : "text-slate-400 hover:text-slate-200"
                    }`}
                >
                  {t === "login" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            {/* Heading */}
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="text-2xl font-bold text-white mb-1">
                  {tab === "login" ? "Welcome back" : "Create your account"}
                </h1>
                <p className="text-slate-400 text-sm mb-6">
                  {tab === "login"
                    ? "Sign in to access your knowledge base"
                    : "Join thousands of industrial teams using AI"}
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {tab === "register" && (
                    <InputField
                      icon={User}
                      type="text"
                      placeholder="Full name"
                      value={form.name}
                      onChange={set("name")}
                    />
                  )}
                  <InputField
                    icon={Mail}
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={set("email")}
                  />
                  <InputField
                    icon={Lock}
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={set("password")}
                  />

                  {/* Error */}
                  <AnimatePresence>
                    {displayError && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-start gap-2.5 rounded-xl bg-red-500/10
                                   border border-red-500/30 px-3.5 py-3"
                      >
                        <AlertCircle size={15} className="text-red-400 mt-0.5 flex-shrink-0" />
                        <p className="text-red-300 text-sm">{displayError}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
                               bg-gradient-to-r from-violet-600 to-indigo-600 text-white
                               font-semibold text-sm shadow-lg shadow-violet-500/30
                               hover:from-violet-500 hover:to-indigo-500
                               disabled:opacity-60 disabled:cursor-not-allowed
                               transition-all duration-200"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        {tab === "login" ? "Sign In" : "Create Account"}
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Switch tab link */}
                <p className="mt-5 text-center text-slate-500 text-sm">
                  {tab === "login" ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => { setTab(tab === "login" ? "register" : "login"); setLocalError(""); }}
                    className="text-violet-400 hover:text-violet-300 font-medium transition-colors"
                  >
                    {tab === "login" ? "Create one" : "Sign in"}
                  </button>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Back to landing */}
        <p className="mt-4 text-center text-slate-600 text-xs">
          <button
            onClick={() => { window.location.hash = "#landing"; }}
            className="hover:text-slate-400 transition-colors"
          >
            ← Back to home
          </button>
        </p>
      </motion.div>
    </div>
  );
}
