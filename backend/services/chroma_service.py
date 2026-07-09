import chromadb

class ChromaService:
    def __init__(self):
        self.client = chromadb.PersistentClient(path="./chroma_db")
        self.collection = self.client.get_or_create_collection(name="documents")

    def add_chunks(self, chunks: list[str], embeddings: list[list[float]], metadatas: list[dict], ids: list[str]):
        """Store chunks in ChromaDB."""
        self.collection.add(
            documents=chunks,
            embeddings=embeddings,
            metadatas=metadatas,
            ids=ids
        )

    def query_chunks(self, query_embedding: list[float], n_results: int = 5) -> dict:
        """Retrieve the top-n most relevant chunks for a given query embedding."""
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            include=["documents", "metadatas", "distances"]
        )
        return results

    def get_by_equipment(self, equipment_id: str) -> dict:
        """Retrieve all document chunks that mention a specific equipment tag."""
        results = self.collection.get(
            where={"equipment_tags": {"$contains": equipment_id}},
            include=["documents", "metadatas"]
        )
        
        # Fallback: scan all stored metadata for a substring match if $contains didn't match
        if not results.get("documents"):
            all_data = self.collection.get(include=["documents", "metadatas"])
            docs = all_data.get("documents", [])
            metas = all_data.get("metadatas", [])
            ids = all_data.get("ids", [])
            
            filtered_docs = []
            filtered_metas = []
            filtered_ids = []
            
            for d, m, i in zip(docs, metas, ids):
                if equipment_id.lower() in m.get("equipment_tags", "").lower():
                    filtered_docs.append(d)
                    filtered_metas.append(m)
                    filtered_ids.append(i)
                    
            results = {
                "ids": filtered_ids,
                "documents": filtered_docs,
                "metadatas": filtered_metas
            }
            
        return results

    def get_all_metadata(self) -> dict:
        """Retrieve all stored metadata (for graph building)."""
        results = self.collection.get(
            include=["metadatas"]
        )
        return results

    def delete_by_filename(self, filename: str) -> int:
        """Delete all chunks whose source_filename matches the given filename.
        Returns the number of deleted chunks."""
        results = self.collection.get(
            where={"source_filename": filename},
            include=["metadatas"]
        )
        ids = results.get("ids", [])
        if ids:
            self.collection.delete(ids=ids)
        return len(ids)

chroma_service = ChromaService()
