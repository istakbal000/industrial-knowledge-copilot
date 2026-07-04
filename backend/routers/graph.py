import json
import tempfile
import os
from fastapi import APIRouter, HTTPException
from fastapi.responses import HTMLResponse
import networkx as nx
from pyvis.network import Network
from services.chroma_service import chroma_service
from services.groq_service import groq_service

router = APIRouter(prefix="/graph", tags=["Knowledge Graph"])


def _collect_metadata_for_equipment(equipment_id: str) -> list[dict]:
    """
    Retrieve all metadata entries from ChromaDB that mention the given equipment_id.
    First tries the ChromaDB $contains filter; if that returns nothing (e.g. because
    tags are comma-separated strings), falls back to a case-insensitive Python scan.
    """
    results = chroma_service.get_by_equipment(equipment_id=equipment_id)
    metadatas = results.get("metadatas", [])

    if not metadatas:
        # Fallback: scan all stored metadata for a substring match
        all_results = chroma_service.get_all_metadata()
        all_metadatas = all_results.get("metadatas", [])
        metadatas = [
            m for m in all_metadatas
            if equipment_id.lower() in m.get("equipment_tags", "").lower()
        ]

    return metadatas


def _build_networkx_graph(equipment_id: str, metadatas: list[dict]) -> nx.Graph:
    """
    Build a NetworkX graph from the ingestion metadata.

    Node types:
      - equipment  (orange)   — the central asset
      - document   (blue)     — source files
      - personnel  (green)    — people mentioned
      - regulation (red)      — regulatory standards

    Edge types are chosen by doc_type so the graph tells a story:
      maintenance_log   → "maintained_by"
      inspection_report → "inspected_by"
      incident_report   → "investigated_by"
      sop / other       → "referenced_in"
    """
    G = nx.Graph()

    # Central equipment node
    G.add_node(equipment_id, label=equipment_id, type="equipment",
               color="#f97316", size=35, title=f"Equipment: {equipment_id}")

    seen_docs = set()
    seen_personnel = set()
    seen_regulations = set()
    seen_equipment = set()

    # We also need the entity data that was extracted during ingestion.
    # Since we stored equipment_tags in metadata but not personnel / regulatory_refs,
    # we'll re-extract them from the stored chunks using Groq for *unique documents*.
    # To avoid excessive Groq calls, we gather unique filenames and extract once per doc.
    unique_docs = {}
    all_results = chroma_service.get_by_equipment(equipment_id)
    documents = all_results.get("documents", [])
    all_metas = all_results.get("metadatas", [])

    # If the $contains filter didn't work, fall back
    if not documents:
        all_data = chroma_service.get_all_metadata()
        full_data = chroma_service.collection.get(include=["documents", "metadatas"])
        documents = full_data.get("documents", [])
        all_metas = full_data.get("metadatas", [])
        # Filter to only those mentioning equipment
        filtered_docs = []
        filtered_metas = []
        for doc, meta in zip(documents, all_metas):
            if equipment_id.lower() in meta.get("equipment_tags", "").lower():
                filtered_docs.append(doc)
                filtered_metas.append(meta)
        documents = filtered_docs
        all_metas = filtered_metas

    # Group text chunks by filename for entity extraction
    for doc_text, meta in zip(documents, all_metas):
        fname = meta.get("source_filename", "unknown")
        if fname not in unique_docs:
            unique_docs[fname] = {"text": "", "meta": meta}
        unique_docs[fname]["text"] += " " + (doc_text or "")

    for fname, info in unique_docs.items():
        meta = info["meta"]
        doc_type = meta.get("doc_type", "unknown")
        doc_node_id = f"doc_{fname}"

        # --- Document node ---
        if fname not in seen_docs:
            seen_docs.add(fname)
            G.add_node(doc_node_id, label=fname, type="document",
                       doc_type=doc_type, color="#3b82f6", size=25,
                       title=f"Document: {fname} ({doc_type})")
            G.add_edge(equipment_id, doc_node_id, label="appears_in",
                       color="#94a3b8")

        # --- Extract entities from the concatenated chunk text ---
        sample = info["text"][:3000]
        try:
            entities = groq_service.extract_entities(sample)
        except Exception:
            entities = {"personnel": [], "regulatory_refs": [], "equipment_tags": []}

        # --- Personnel nodes ---
        edge_label_map = {
            "maintenance_log": "maintained_by",
            "inspection_report": "inspected_by",
            "incident_report": "investigated_by",
        }
        edge_label = edge_label_map.get(doc_type, "referenced_in")

        for person in entities.get("personnel", []):
            person_id = f"person_{person}"
            if person not in seen_personnel:
                seen_personnel.add(person)
                G.add_node(person_id, label=person, type="personnel",
                           color="#22c55e", size=20, title=f"Personnel: {person}")
            # Connect document → person
            G.add_edge(doc_node_id, person_id, label=edge_label,
                       color="#86efac")

        # --- Regulation nodes ---
        for reg in entities.get("regulatory_refs", []):
            reg_id = f"reg_{reg}"
            if reg not in seen_regulations:
                seen_regulations.add(reg)
                G.add_node(reg_id, label=reg, type="regulation",
                           color="#ef4444", size=20, title=f"Regulation: {reg}")
            G.add_edge(doc_node_id, reg_id, label="references",
                       color="#fca5a5")

        # --- Co-mentioned equipment nodes ---
        for tag in entities.get("equipment_tags", []):
            tag = tag.strip()
            if tag and tag != equipment_id and tag not in seen_equipment:
                seen_equipment.add(tag)
                equip_id = f"equip_{tag}"
                G.add_node(equip_id, label=tag, type="equipment",
                           color="#a855f7", size=22, title=f"Co-mentioned equipment: {tag}")
                G.add_edge(equipment_id, equip_id, label="co_mentioned",
                           color="#c4b5fd")

    return G


def _graph_to_pyvis_html(G: nx.Graph, equipment_id: str) -> str:
    """Render a NetworkX graph as a standalone interactive Pyvis HTML string."""
    net = Network(
        height="600px",
        width="100%",
        bgcolor="#1e1e2e",      # dark background for premium look
        font_color="#e2e8f0",
        directed=False,
    )
    net.from_nx(G)

    # Physics settings for a nice spring layout
    net.set_options("""
    {
      "physics": {
        "forceAtlas2Based": {
          "gravitationalConstant": -80,
          "centralGravity": 0.01,
          "springLength": 150,
          "springConstant": 0.08
        },
        "solver": "forceAtlas2Based",
        "stabilization": { "iterations": 100 }
      },
      "interaction": {
        "hover": true,
        "tooltipDelay": 200,
        "zoomView": true
      },
      "edges": {
        "smooth": { "type": "continuous" },
        "font": { "size": 10, "color": "#94a3b8", "strokeWidth": 0 }
      }
    }
    """)

    # Generate HTML string (Pyvis writes to file, so we use a temp file)
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".html", mode="w", encoding="utf-8")
    tmp.close()
    net.save_graph(tmp.name)
    with open(tmp.name, "r", encoding="utf-8") as f:
        html_content = f.read()
    os.remove(tmp.name)
    return html_content


@router.get("/{equipment_id}")
async def get_knowledge_graph(equipment_id: str):
    """
    Return a JSON representation of the knowledge graph for a given equipment ID.
    Nodes: equipment, documents, personnel, regulatory_refs.
    Edges: appears_in, maintained_by, inspected_by, investigated_by, references.
    """
    try:
        metadatas = _collect_metadata_for_equipment(equipment_id)

        if not metadatas:
            return {
                "nodes": [{"id": equipment_id, "label": equipment_id, "type": "equipment"}],
                "edges": [],
                "message": f"No documents found mentioning '{equipment_id}'. Ingest docs first.",
                "equipment_id": equipment_id
            }

        G = _build_networkx_graph(equipment_id, metadatas)

        # Convert to JSON-serializable format for the frontend
        nodes = []
        for node_id, data in G.nodes(data=True):
            nodes.append({"id": node_id, **data})

        edges = []
        for u, v, data in G.edges(data=True):
            edges.append({"from": u, "to": v, **data})

        return {"nodes": nodes, "edges": edges, "equipment_id": equipment_id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{equipment_id}/html")
async def get_knowledge_graph_html(equipment_id: str):
    """
    Return a fully self-contained interactive Pyvis HTML page for the
    knowledge graph of the given equipment ID.  The frontend can embed
    this directly in an <iframe>.
    """
    try:
        metadatas = _collect_metadata_for_equipment(equipment_id)

        if not metadatas:
            return HTMLResponse(
                content=f"<html><body style='background:#1e1e2e;color:#e2e8f0;font-family:sans-serif;'>"
                        f"<h2>No documents found for {equipment_id}</h2>"
                        f"<p>Ingest relevant documents first.</p></body></html>",
                status_code=200,
            )

        G = _build_networkx_graph(equipment_id, metadatas)
        html = _graph_to_pyvis_html(G, equipment_id)
        return HTMLResponse(content=html, status_code=200)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
