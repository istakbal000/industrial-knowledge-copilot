/**
 * API helper — centralizes all backend calls.
 * Attaches JWT Bearer token from localStorage to every request.
 * Uses the Vite dev proxy (/api → http://localhost:8000).
 */

const BASE = "/api";
const TOKEN_KEY = "ikc_token";

/** Get current JWT from localStorage */
function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/** Build auth headers, merging with any extra headers */
function authHeaders(extra = {}) {
  const token = getToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

/** Generic fetch wrapper with auth + error handling */
async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      ...authHeaders(options.headers),
    },
  });

  if (res.status === 401) {
    // Token expired or invalid — redirect to login
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("ikc_user");
    window.location.hash = "#login";
    throw new Error("Session expired. Please sign in again.");
  }

  if (!res.ok) {
    const text = await res.text();
    // FastAPI returns errors as {"detail": "..."}; extract it for a clean message
    try {
      const json = JSON.parse(text);
      throw new Error(
        typeof json.detail === "string"
          ? json.detail
          : JSON.stringify(json.detail) || `HTTP ${res.status}`
      );
    } catch (parseErr) {
      if (parseErr instanceof SyntaxError) {
        throw new Error(text || `HTTP ${res.status}`);
      }
      throw parseErr;
    }
  }

  return res.json();
}

// ── Auth endpoints ────────────────────────────────────────────────────────────

export async function apiLogin(email, password) {
  return apiFetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function apiRegister(name, email, password) {
  return apiFetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
}

export async function apiMe() {
  return apiFetch("/auth/me");
}

// ── Document ingestion ────────────────────────────────────────────────────────

/**
 * Upload a file to the ingestion pipeline.
 * @param {File} file
 * @returns {Promise<object>} { message, filename, chunks_processed, entities_extracted }
 */
export async function ingestFile(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${BASE}/ingest/`, {
    method: "POST",
    headers: authHeaders(), // no Content-Type — browser sets multipart boundary
    body: form,
  });
  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("ikc_user");
    window.location.hash = "#login";
    throw new Error("Session expired.");
  }
  if (!res.ok) {
    const text = await res.text();
    try {
      const json = JSON.parse(text);
      throw new Error(
        typeof json.detail === "string"
          ? json.detail
          : JSON.stringify(json.detail) || `HTTP ${res.status}`
      );
    } catch (parseErr) {
      if (parseErr instanceof SyntaxError) {
        throw new Error(text || `HTTP ${res.status}`);
      }
      throw parseErr;
    }
  }
  return res.json();
}

/**
 * Delete all ingested chunks for a given filename from the vector store.
 * @param {string} filename
 */
export async function deleteFile(filename) {
  return apiFetch(`/ingest/${encodeURIComponent(filename)}`, { method: "DELETE" });
}

// ── Query ─────────────────────────────────────────────────────────────────────

/**
 * Ask a natural-language question against the knowledge base.
 * @param {string} question
 * @param {number} topK
 * @returns {Promise<object>} { answer, sources }
 */
export async function queryKnowledgeBase(question, topK = 5) {
  return apiFetch("/query/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, top_k: topK }),
  });
}

// ── Graph ─────────────────────────────────────────────────────────────────────

/**
 * Get the knowledge-graph JSON for an equipment ID.
 * @param {string} equipmentId
 */
export async function getGraphData(equipmentId) {
  return apiFetch(`/graph/${encodeURIComponent(equipmentId)}`);
}

/**
 * URL for the interactive Pyvis HTML graph (used in an iframe).
 * Appends token as query param since iframes can't set headers.
 */
export function getGraphHtmlUrl(equipmentId) {
  const token = getToken();
  const qs = token ? `?token=${encodeURIComponent(token)}` : "";
  return `${BASE}/graph/${encodeURIComponent(equipmentId)}/html${qs}`;
}

// ── Compliance ────────────────────────────────────────────────────────────────

/**
 * Run a compliance gap check for an equipment ID.
 * @param {string} equipmentId
 * @returns {Promise<object>} { equipment_id, gaps, summary }
 */
export async function checkCompliance(equipmentId) {
  return apiFetch(`/compliance/${encodeURIComponent(equipmentId)}`, { method: "POST" });
}
