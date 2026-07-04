import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { AuthProvider } from './contexts/AuthContext'
import LandingPage from './landing/LandingPage'
import AuthPage from './pages/AuthPage'
import App from './App'

// Super simple hash-based router
function Router() {
  const hash = window.location.hash || "#landing";

  if (hash === "#login") {
    return <AuthPage />;
  }
  if (hash === "#app") {
    return <App />;
  }
  // Default to landing page
  return <LandingPage />;
}

const root = createRoot(document.getElementById('root'));

function renderApp() {
  root.render(
    <StrictMode>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </StrictMode>,
  );
}

// Re-render on hash change
window.addEventListener("hashchange", renderApp);

renderApp();
