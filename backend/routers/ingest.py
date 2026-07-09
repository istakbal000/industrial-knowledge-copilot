import os
import uuid
import tempfile
import traceback
from fastapi import APIRouter, UploadFile, File, HTTPException
from services.chroma_service import chroma_service
from services.groq_service import groq_service
from services.embedding_service import embedding_service

try:
    import pytesseract
    tesseract_path = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
    if os.path.exists(tesseract_path):
        pytesseract.pytesseract.tesseract_cmd = tesseract_path
except ImportError:
    pass

# ── Extension Sets ─────────────────────────────────────────────────────────────
EXCEL_EXTENSIONS = {".xls", ".xlsx", ".xlsm", ".xlsb"}
PDF_EXTENSIONS   = {".pdf"}
IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".tiff", ".bmp", ".gif", ".webp"}
TEXT_EXTENSIONS  = {".txt", ".md", ".csv", ".log", ".json", ".xml", ".html", ".htm"}
DOCX_EXTENSIONS  = {".docx", ".doc"}

router = APIRouter(prefix="/ingest", tags=["Ingestion"])


# ── Parsers ───────────────────────────────────────────────────────────────────

def parse_excel_file(file_path: str) -> str:
    """Parse XLS/XLSX files into readable text using pandas."""
    import pandas as pd
    all_text_parts = []
    with pd.ExcelFile(file_path) as xl:
        for sheet_name in xl.sheet_names:
            df = xl.parse(sheet_name)
            df = df.dropna(how="all").dropna(axis=1, how="all")
            if df.empty:
                continue
            sheet_text = f"[Sheet: {sheet_name}]\n"
            sheet_text += df.to_string(index=False)
            all_text_parts.append(sheet_text)
    return "\n\n".join(all_text_parts)


def parse_pdf_file(file_path: str) -> str:
    """Parse PDF using PyMuPDF, with Tesseract fallback for scanned images."""
    try:
        import fitz
        doc = fitz.open(file_path)
        text = ""
        for page in doc:
            text += page.get_text()
        if text.strip():
            return text.strip()
            
        # Fallback to OCR if no text found
        import pytesseract
        from PIL import Image
        import io
        
        ocr_text = ""
        for page in doc:
            pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))  # 2x zoom for better OCR
            img = Image.open(io.BytesIO(pix.tobytes("png")))
            ocr_text += pytesseract.image_to_string(img)
        return ocr_text.strip()
    except Exception as e:
        print(f"PyMuPDF parsing failed: {e}")

    return ""


def parse_docx_file(file_path: str) -> str:
    """Parse DOCX files using python-docx."""
    try:
        import docx
        doc = docx.Document(file_path)
        paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
        # Also extract tables
        table_texts = []
        for table in doc.tables:
            for row in table.rows:
                row_text = " | ".join(cell.text.strip() for cell in row.cells if cell.text.strip())
                if row_text:
                    table_texts.append(row_text)
        return "\n".join(paragraphs + table_texts)
    except Exception as e:
        raise RuntimeError(f"DOCX parsing failed: {e}")


def parse_image_file(file_path: str) -> str:
    """Parse image files using pytesseract OCR."""
    try:
        import pytesseract
        from PIL import Image
        
        # Explicitly specify the path to tesseract.exe since it's not in the system PATH
        pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
        
        img = Image.open(file_path)
        text = pytesseract.image_to_string(img)
        return text.strip()
    except pytesseract.TesseractNotFoundError:
        raise RuntimeError(
            "Tesseract OCR is not installed. To parse images, install Tesseract from "
            "https://github.com/UB-Mannheim/tesseract/wiki and add it to PATH."
        )
    except Exception as e:
        raise RuntimeError(f"Image OCR failed: {e}")


def parse_text_file(file_path: str) -> str:
    """Read plain text / CSV / JSON files."""
    try:
        with open(file_path, "r", encoding="utf-8", errors="replace") as f:
            return f.read()
    except Exception as e:
        raise RuntimeError(f"Text file reading failed: {e}")


def parse_with_unstructured(file_path: str) -> str:
    """Generic fallback using unstructured auto-partition."""
    try:
        from unstructured.partition.auto import partition
        from unstructured.cleaners.core import clean
        elements = partition(filename=file_path)
        return "\n".join([clean(e.text) for e in elements if hasattr(e, "text") and e.text])
    except Exception as e:
        raise RuntimeError(f"Unstructured parsing failed: {e}")


def parse_file(file_path: str, filename: str) -> str:
    """Route file to the correct parser based on extension."""
    ext = os.path.splitext(filename)[1].lower()

    if ext in EXCEL_EXTENSIONS:
        return parse_excel_file(file_path)
    elif ext in PDF_EXTENSIONS:
        text = parse_pdf_file(file_path)
        if not text:
            raise RuntimeError(
                "PDF could not be parsed. It may be a scanned/image-only PDF. "
                "Install Tesseract OCR for image PDF support."
            )
        return text
    elif ext in DOCX_EXTENSIONS:
        return parse_docx_file(file_path)
    elif ext in IMAGE_EXTENSIONS:
        return parse_image_file(file_path)
    elif ext in TEXT_EXTENSIONS:
        return parse_text_file(file_path)
    else:
        # Try unstructured auto-detect for unknown types
        try:
            return parse_with_unstructured(file_path)
        except Exception:
            # Last resort: plain text read
            try:
                return parse_text_file(file_path)
            except Exception:
                raise RuntimeError(
                    f"Unsupported file type '{ext}'. Supported: PDF, DOCX, XLSX/XLS, "
                    "PNG/JPG/JPEG, TXT, CSV, MD."
                )


# ── Chunker ───────────────────────────────────────────────────────────────────

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> list[str]:
    """Basic word-based chunker (~500 words with overlap)."""
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
        i += chunk_size - overlap
    return chunks


# ── Routes ────────────────────────────────────────────────────────────────────

@router.post("/")
async def ingest_file(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")

    tmp_path = None
    try:
        suffix = os.path.splitext(file.filename)[1]
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            content = await file.read()
            tmp.write(content)
            tmp_path = tmp.name

        # ── Parse ─────────────────────────────────────────────────────────────
        try:
            full_text = parse_file(tmp_path, file.filename)
        except RuntimeError as parse_err:
            raise HTTPException(status_code=400, detail=str(parse_err))

        if not full_text.strip():
            raise HTTPException(
                status_code=400,
                detail=f"File '{file.filename}' was parsed but contained no readable text."
            )

        # ── Chunk ──────────────────────────────────────────────────────────────
        chunks = chunk_text(full_text, chunk_size=500, overlap=50)

        # ── Entity extraction (first 3000 chars to avoid rate limits) ──────────
        sample_text = full_text[:3000]
        entities = groq_service.extract_entities(sample_text)

        # ── Embeddings ─────────────────────────────────────────────────────────
        embeddings = embedding_service.embed_texts(chunks)

        # ── Store in ChromaDB ──────────────────────────────────────────────────
        metadatas = []
        ids = []
        for i, chunk in enumerate(chunks):
            tags = ", ".join(entities.get("equipment_tags", []))
            metadatas.append({
                "source_filename": file.filename,
                "doc_type": entities.get("doc_type", "unknown"),
                "equipment_tags": tags,
                "chunk_index": i
            })
            ids.append(f"{uuid.uuid4()}-{i}")

        if chunks:
            chroma_service.add_chunks(
                chunks=chunks,
                embeddings=embeddings,
                metadatas=metadatas,
                ids=ids
            )

        # ── Normalise equipment_tags to list ───────────────────────────────────
        equipment_tags = entities.get("equipment_tags", [])
        if isinstance(equipment_tags, str):
            equipment_tags = [t.strip() for t in equipment_tags.split(",") if t.strip()]
        elif not isinstance(equipment_tags, list):
            equipment_tags = list(equipment_tags) if equipment_tags else []

        return {
            "message": "File ingested successfully",
            "filename": file.filename,
            "chunks_processed": len(chunks),
            "entities_extracted": equipment_tags,
            "entities": entities
        }

    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if tmp_path and os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except Exception:
                pass


@router.delete("/{filename}")
async def delete_file(filename: str):
    """Remove all ingested chunks for the given filename from the vector store."""
    from urllib.parse import unquote
    filename = unquote(filename)
    deleted_count = chroma_service.delete_by_filename(filename)
    if deleted_count == 0:
        raise HTTPException(status_code=404, detail=f"No chunks found for file '{filename}'")
    return {
        "message": f"Deleted {deleted_count} chunk(s) for '{filename}'",
        "filename": filename,
        "chunks_deleted": deleted_count
    }
