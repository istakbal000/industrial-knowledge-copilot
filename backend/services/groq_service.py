import os
import json
import time
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

class GroqService:
    def __init__(self):
        self.client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
        self.model = "llama-3.3-70b-versatile"

    def extract_entities(self, text: str, retries=3, backoff=2) -> dict:
        """Extract structured JSON entities from text using Groq."""
        system_prompt = """
        You are an industrial knowledge extractor. Extract the following entities from the text in JSON format:
        {
          "equipment_tags": ["list", "of", "equipment", "tags"],
          "dates": ["list", "of", "dates"],
          "regulatory_refs": ["list", "of", "regulatory", "references"],
          "personnel": ["list", "of", "personnel", "names"],
          "doc_type": "one of: maintenance_log, inspection_report, sop, drawing_spec, incident_report"
        }
        Only output the JSON object.
        """
        for attempt in range(retries):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": text}
                    ],
                    response_format={"type": "json_object"}
                )
                
                content = response.choices[0].message.content
                return json.loads(content)
            except Exception as e:
                # Catch rate limits or malformed json
                if "429" in str(e) and attempt < retries - 1:
                    time.sleep(backoff ** attempt)
                elif attempt == retries - 1:
                    print(f"Failed to extract entities: {e}")
                    return {
                        "equipment_tags": [], "dates": [], "regulatory_refs": [], 
                        "personnel": [], "doc_type": "unknown"
                    }

    def generate_answer(self, question: str, context_chunks: list[dict], retries: int = 3, backoff: int = 2) -> dict:
        """Generate a markdown answer with source citations based on retrieved context chunks."""
        # context_chunks is a list of dicts with 'text' and 'metadata'
        context_parts = []
        for i, chunk in enumerate(context_chunks):
            meta = chunk.get("metadata", {})
            filename = meta.get("source_filename", f"Document_{i+1}")
            text = chunk.get("text", "")
            context_parts.append(f"[Source: {filename}]: {text}")
            
        context = "\n\n---\n\n".join(context_parts)
        
        system_prompt = """
        You are an expert industrial knowledge assistant. Answer the user's question based ONLY on the provided context.
        Structure your response as follows (use markdown):
        1. A clear, detailed answer in markdown format.
        2. You MUST cite the source filename for EVERY factual claim you make inline (e.g. "According to [filename]...").
        3. For each key claim, include a confidence score (HIGH, MEDIUM, or LOW) directly next to the claim based on how well the context supports it.
        4. If the answer isn't in the context, say so explicitly.
        """
        user_prompt = f"Context:\n{context}\n\nQuestion: {question}"

        for attempt in range(retries):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt}
                    ]
                )
                answer_text = response.choices[0].message.content
                return {"answer": answer_text}
            except Exception as e:
                if "429" in str(e) and attempt < retries - 1:
                    time.sleep(backoff ** attempt)
                elif attempt == retries - 1:
                    print(f"Failed to generate answer: {e}")
                    return {"answer": "I was unable to generate a response at this time. Please try again."}

    def check_compliance(self, context_chunks: list[str], equipment_id: str, retries: int = 3, backoff: int = 2) -> dict:
        """Check for compliance gaps based on the retrieved document chunks."""
        context = "\n\n---\n\n".join(
            [f"[Source {i+1}]: {chunk}" for i, chunk in enumerate(context_chunks)]
        )
        system_prompt = """
        You are an industrial compliance auditor. Analyze the provided documents and identify any compliance gaps.
        Respond ONLY with a valid JSON object in this exact format:
        {
          "gaps": [
            {
              "description": "Description of the compliance gap",
              "procedure": "Which procedure or document is relevant",
              "regulation": "Which regulation or standard is potentially violated",
              "severity": "HIGH | MEDIUM | LOW"
            }
          ],
          "summary": "A short overall compliance assessment."
        }
        If no compliance gaps are found, return an empty gaps array with a positive summary.
        """
        user_prompt = f"Equipment ID: {equipment_id}\n\nDocuments to audit:\n{context}"

        for attempt in range(retries):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt}
                    ],
                    response_format={"type": "json_object"}
                )
                content = response.choices[0].message.content
                return json.loads(content)
            except Exception as e:
                if "429" in str(e) and attempt < retries - 1:
                    time.sleep(backoff ** attempt)
                elif attempt == retries - 1:
                    print(f"Failed to check compliance: {e}")
                    return {"gaps": [], "summary": "Compliance check failed. Please try again."}

groq_service = GroqService()
