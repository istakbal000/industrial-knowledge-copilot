from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.embedding_service import embedding_service
from services.chroma_service import chroma_service
from services.groq_service import groq_service

router = APIRouter(prefix="/query", tags=["Query Engine"])

class QueryRequest(BaseModel):
    question: str
    top_k: int = 5

@router.post("/")
async def query_knowledge_base(request: QueryRequest):
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")
        
    try:
        # Embed the query
        query_embedding = embedding_service.embed_texts([request.question])[0]
        
        # Retrieve relevant chunks from ChromaDB
        results = chroma_service.query_chunks(query_embedding, n_results=request.top_k)
        
        if not results or not results.get("documents") or not results["documents"][0]:
            return {"answer": "No relevant context found in the database.", "sources": []}
            
        # Format the context for Groq
        context_chunks = []
        documents = results["documents"][0]
        metadatas = results["metadatas"][0] if results.get("metadatas") else [{}] * len(documents)
        
        for doc, meta in zip(documents, metadatas):
            context_chunks.append({
                "text": doc,
                "metadata": meta
            })
            
        # Call Groq to generate answer
        response = groq_service.generate_answer(
            question=request.question,
            context_chunks=context_chunks
        )
        
        return {
            "answer": response.get("answer", "Error generating response."),
            "sources": metadatas  # Provide the sources directly for the frontend to render chips
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
