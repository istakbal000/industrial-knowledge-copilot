/**
 * ProtectedRoute — redirects unauthenticated users to the landing page.
 * Shows a spinner while the auth state is loading from localStorage.
 */

import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-slate-400 text-sm">Verifying session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to landing / login
    window.location.hash = "#login";
    return null;
  }

  return children;
}
