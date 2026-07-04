from fastapi import APIRouter, HTTPException
from services.chroma_service import chroma_service
from services.groq_service import groq_service

router = APIRouter(prefix="/compliance", tags=["Compliance"])


@router.post("/{equipment_id}")
async def check_compliance(equipment_id: str):
    """
    Compliance gap-detection agent.

    1. Retrieves ALL document chunks tagged with the given equipment_id from ChromaDB.
    2. Sends the combined context to Groq and asks it to compare current procedures
       against regulatory requirements and list specific gaps with citations.
    3. Returns a structured JSON response with gaps, severity levels, and a summary.
    """
    try:
        # --- Gather all relevant chunks for this equipment ---
        results = chroma_service.get_by_equipment(equipment_id=equipment_id)
        documents = results.get("documents", [])
        metadatas = results.get("metadatas", [])

        # Fallback: case-insensitive substring scan if $contains didn't match
        if not documents:
            full_data = chroma_service.collection.get(include=["documents", "metadatas"])
            all_docs = full_data.get("documents", [])
            all_metas = full_data.get("metadatas", [])
            documents = []
            metadatas = []
            for doc, meta in zip(all_docs, all_metas):
                if equipment_id.lower() in meta.get("equipment_tags", "").lower():
                    documents.append(doc)
                    metadatas.append(meta)

        if not documents:
            return {
                "equipment_id": equipment_id,
                "gaps": [],
                "summary": f"No documents found for equipment '{equipment_id}'. "
                           "Ingest relevant documents before running a compliance check.",
            }

        # --- Build labelled context chunks so the LLM knows which file each chunk came from ---
        labelled_chunks = []
        for doc_text, meta in zip(documents, metadatas):
            fname = meta.get("source_filename", "unknown")
            doc_type = meta.get("doc_type", "unknown")
            labelled_chunks.append(
                f"[File: {fname} | Type: {doc_type}]\n{doc_text}"
            )

        # --- Call Groq compliance checker ---
        result = groq_service.check_compliance(
            context_chunks=labelled_chunks,
            equipment_id=equipment_id,
        )

        return {
            "equipment_id": equipment_id,
            "gaps": result.get("gaps", []),
            "summary": result.get("summary", "Compliance check completed."),
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
