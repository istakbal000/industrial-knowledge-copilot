# Product Specification: Industrial Knowledge Copilot

## 1. Product Overview
**Industrial Knowledge Copilot** is a full-stack, AI-powered system designed to manage, analyze, and query industrial documents (e.g., maintenance logs, inspection reports, standard operating procedures). By leveraging Retrieval-Augmented Generation (RAG) and Knowledge Graphs, it allows personnel to quickly extract actionable insights, trace equipment history, and ensure regulatory compliance.

## 2. Target Audience
- **Maintenance Engineers & Technicians**: Needing quick access to equipment manuals, repair history, and procedures.
- **Compliance & Safety Officers**: Requiring automated checks on whether current operations align with regulatory standards.
- **Plant Managers**: Looking for a high-level, interconnected view of personnel, equipment, and documentation.

## 3. Core Features

### 3.1. Intelligent Document Ingestion
- **Multi-format Support**: Upload capabilities for PDFs, text files, Excel spreadsheets, and images.
- **Automated Processing**: 
  - Extracts text using the `unstructured` library.
  - Chunks text into manageable sizes (e.g., ~500 tokens).
  - Uses Large Language Models (LLMs) to automatically extract key entities such as equipment tags, document types, personnel names, and regulatory references.
- **Vector Storage**: Generates embeddings via `sentence-transformers` and stores them alongside metadata in a local `ChromaDB` vector database.

### 3.2. Query Engine (RAG)
- **Natural Language Q&A**: Users can ask complex questions about their industrial data.
- **Context-Aware Responses**: Embeds the user query, retrieves the most relevant document chunks from ChromaDB, and uses the LLM (via Groq) to synthesize an accurate answer.
- **Source Citations**: Returns exact sources and metadata alongside the answer to ensure trust and traceability.

### 3.3. Interactive Knowledge Graph
- **Entity Relationship Mapping**: Dynamically builds a graph connecting a central piece of equipment to its related documents, personnel, and regulations.
- **Contextual Edges**: Relationships are mapped contextually (e.g., "maintained_by", "inspected_by", "investigated_by", "references") based on the document type (e.g., maintenance log vs. incident report).
- **Interactive Visualization**: Rendered using NetworkX and Pyvis to provide a rich, zoomable, and interactive UI component for the frontend.

### 3.4. Compliance Gap Detection
- **Automated Auditing**: Users can run a compliance check against specific equipment IDs.
- **Context Gathering**: Retrieves all historical and procedural documentation linked to the equipment.
- **Gap Analysis**: Uses the LLM to cross-reference operational logs with regulatory requirements, outputting a structured list of compliance gaps, severity levels, and an executive summary.

## 4. Technical Architecture

### 4.1. Backend (API Layer)
- **Framework**: `FastAPI` (Python)
- **Database**: `ChromaDB` for vector storage and semantic search.
- **AI/LLM**: `Groq` API for high-speed entity extraction, question answering, and compliance reasoning.
- **Embeddings**: Local processing using `sentence-transformers`.
- **Data Parsing**: `unstructured`, `pdf2image`, `pytesseract`, `openpyxl`.
- **Graph Processing**: `NetworkX` for graph construction and `Pyvis` for HTML graph generation.

### 4.2. Frontend (UI Layer)
- **Framework**: `React` (v19) powered by `Vite`.
- **Styling**: `TailwindCSS` (v4) for rapid, responsive UI development.
- **Integration**: Communicates with the FastAPI backend via RESTful endpoints.

## 5. API Endpoints Overview

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/ingest/` | POST | Uploads a file, extracts text/entities, and stores embeddings in ChromaDB. |
| `/query/` | POST | Accepts a natural language question and returns an AI-generated answer with sources. |
| `/graph/{equipment_id}` | GET | Returns a JSON representation of the knowledge graph nodes and edges. |
| `/graph/{equipment_id}/html` | GET | Returns a self-contained, interactive HTML Pyvis network graph. |
| `/compliance/{equipment_id}` | POST | Analyzes documents related to the equipment and returns identified compliance gaps. |

## 6. Future Enhancements (Roadmap)
- **User Authentication & Role-Based Access Control (RBAC)** to secure sensitive documents.
- **Batch Processing** for ingesting entire historical archives asynchronously.
- **Real-time API Integrations** with existing ERP or CMMS (Computerized Maintenance Management Systems) software.
