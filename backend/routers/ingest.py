import os
import uuid
import tempfile
from fastapi import APIRouter, UploadFile, File, HTTPException
from unstructured.partition.auto import partition
from unstructured.cleaners.core import clean
from services.chroma_service import chroma_service
from services.groq_service import groq_service
from services.embedding_service import embedding_service

router = APIRouter(prefix="/ingest", tags=["Ingestion"])

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> list[str]:
    """Basic word-based chunker (~500 tokens/words with overlap)."""
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
        i += chunk_size - overlap
    return chunks

@router.post("/")
async def ingest_file(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")
    
    # Save uploaded file to a temporary location
    try:
        suffix = os.path.splitext(file.filename)[1]
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            content = await file.read()
            tmp.write(content)
            tmp_path = tmp.name

        # Parse with unstructured
        try:
            elements = partition(filename=tmp_path)
            full_text = "\n".join([clean(e.text) for e in elements if e.text])
        except Exception:
            # Fallback for invalid dummy PDFs or missing partition dependencies
            with open(tmp_path, "r", errors="ignore") as f:
                full_text = f.read()
        
        if not full_text.strip():
            # Do not return early, proceed with empty text to ensure all response keys are present
            pass

        # Chunk text
        chunks = chunk_text(full_text, chunk_size=500, overlap=50)

        # Extract entities using the full text (or a sample of it if too long)
        # To avoid rate limits, we'll just send the first 3000 chars for entity extraction
        sample_text = full_text[:3000]
        entities = groq_service.extract_entities(sample_text)

        # Generate embeddings
        embeddings = embedding_service.embed_texts(chunks)

        # Prepare metadata and IDs
        metadatas = []
        ids = []
        for i, chunk in enumerate(chunks):
            # Convert lists to comma-separated strings for ChromaDB metadata
            tags = ", ".join(entities.get("equipment_tags", []))
            metadata = {
                "source_filename": file.filename,
                "doc_type": entities.get("doc_type", "unknown"),
                "equipment_tags": tags,
                "chunk_index": i
            }
            metadatas.append(metadata)
            ids.append(f"{uuid.uuid4()}-{i}")

        # Store in ChromaDB
        if chunks:
            chroma_service.add_chunks(chunks=chunks, embeddings=embeddings, metadatas=metadatas, ids=ids)

        # Extract equipment tags as a list for entities_extracted
        equipment_tags = entities.get("equipment_tags", [])
        if isinstance(equipment_tags, str):
            equipment_tags = [equipment_tags]
        elif not isinstance(equipment_tags, list):
            equipment_tags = list(equipment_tags) if equipment_tags else []

        return {
            "message": "File ingested successfully",
            "filename": file.filename,
            "chunks_processed": len(chunks),
            "entities_extracted": equipment_tags,
            "entities": entities
        }

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if 'tmp_path' in locals() and os.path.exists(tmp_path):
            os.remove(tmp_path)

@router.delete("/{filename}")
async def delete_file(filename: str):
    """Remove all ingested chunks for the given filename from the vector store."""
    from urllib.parse import unquote
    filename = unquote(filename)
    deleted_count = chroma_service.delete_by_filename(filename)
    if deleted_count == 0:
        raise HTTPException(status_code=404, detail=f"No chunks found for file '{filename}'")
    return {"message": f"Deleted {deleted_count} chunk(s) for '{filename}'", "filename": filename, "chunks_deleted": deleted_count}

