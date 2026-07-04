from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import ingest, query, graph, compliance
from routers import auth as auth_router

app = FastAPI(
    title="Industrial Knowledge Copilot API",
    description="RAG-powered asset intelligence · Knowledge graphs · Compliance audits",
    version="1.0.0",
)

# ── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(auth_router.router)   # /auth/*
app.include_router(ingest.router)        # /ingest/*
app.include_router(query.router)         # /query/*
app.include_router(graph.router)         # /graph/*
app.include_router(compliance.router)    # /compliance/*


@app.get("/", tags=["Health"])
def read_root():
    return {"message": "Industrial Knowledge Copilot API is running ✅"}
