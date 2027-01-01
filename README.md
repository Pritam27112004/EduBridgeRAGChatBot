# EduBridge AI — Conversational RAG Chatbot (Albert)

![EduBridge AI Landing Page](./assets/landing-page.jpg)

A conversational **Retrieval-Augmented Generation (RAG)** customer-support chatbot (**Albert**) for the fictional EdTech platform **EduBridge Learning Technologies Pvt. Ltd.** Albert retrieves grounded context from 7 persisted company PDF documents in **ChromaDB**, reformulates follow-up queries using per-session chat history, and generates concise answers via an OpenAI-compatible LLM exposed through **FastAPI** and a **React** chat widget.

> **Disclaimer:** EduBridge Learning Technologies Pvt. Ltd., its courses, fees, instructors, contact details (`.example` domains), and sample testimonials are completely fictional demonstration data created for RAG development and testing.

---

## System Design

![EduBridge AI System Design](./assets/system-design.jpg)

> *Note on diagram:* The current implementation in `RAGBot/bot.ipynb` and `backend/rag_service.py` uses **`text-embedding-3-large`** (3072-dimensional vectors) for embeddings and **`openai/gpt-5.4-mini`** for chat completions via `https://api.aicredits.in/v1`.

---

## How the RAG Pipeline Works

The pipeline is split into two phases: a **one-time offline ingestion** stored in `RAGBot/chroma_db/`, and a **runtime conversational RAG chain** served by FastAPI (`backend/rag_service.py`). The server reuses the already-persisted ChromaDB collection and never re-embeds PDFs on startup.

```mermaid
flowchart LR
    subgraph Ingestion ["1. Offline Ingestion (RAGBot/bot.ipynb)"]
        PDF["7 EduBridge PDFs\n(14 pages)"] --> Load["PyPDFLoader"]
        Load --> Split["RecursiveCharacterTextSplitter\n1000 chars / 200 overlap"]
        Split --> Emb["OpenAIEmbeddings\ntext-embedding-3-large (3072d)"]
        Emb --> DB[("ChromaDB\nRAGBot/chroma_db/\n48 vectors")]
    end

    subgraph Runtime ["2. Runtime Conversational RAG (backend/rag_service.py)"]
        Q["User Query +\nsession_id"] --> Hist["RunnableWithMessageHistory\nInMemoryChatMessageHistory"]
        Hist --> Reform["create_history_aware_retriever\nStandalone Query Reformulation"]
        Reform --> Ret["Semantic Retrieval\nTop-K (k = 5)"]
        DB -.-> Ret
        Ret --> Stuff["create_stuff_documents_chain\nGrounded System Prompt"]
        Stuff --> LLM["ChatOpenAI\nopenai/gpt-5.4-mini"]
        LLM --> Ans["Concise Grounded Answer\n(saved to session history)"]
    end
```

### 1. Offline Knowledge Base Ingestion (`RAGBot/bot.ipynb`)

| Step | Component | Configuration |
| :--- | :--- | :--- |
| Document Loading | `PyPDFLoader` (`langchain_community`) | Loads all 7 PDFs from `data/pdf/` (**14 pages total**) |
| Text Chunking | `RecursiveCharacterTextSplitter` | `chunk_size=1000`, `chunk_overlap=200`, `separators=["\n\n", "\n", " ", ""]` → **48 chunks** |
| Embeddings | `OpenAIEmbeddings` | `model="text-embedding-3-large"` (**3072 dimensions**) |
| Vector Store | `Chroma` (persistent SQLite + HNSW) | `persist_directory="RAGBot/chroma_db"`, `collection_name="rag_collection"` (**48 vectors**, default L2 metric) |

#### Knowledge Base Documents (`data/pdf/`)

| File | Coverage |
| :--- | :--- |
| `01_Company_Information.pdf` | History, mission/vision, contact details, teaching methodology, fictional instructor profiles |
| `02_Course_Catalog.pdf` | 5 courses (MERN, DSA with Java, Data Science & ML, GenAI & LLM, Cloud & DevOps) |
| `03_Pricing_and_Fees.pdf` | Sample INR fees (₹14,999–₹39,999), 60/40 installments, discounts, taxes, EMI |
| `04_Refund_and_Cancellation_Policy.pdf` | Full refund (≥7 days before start), 80% partial refund (≤7 days after start), timelines |
| `05_Learning_and_Platform_Guide.pdf` | LMS access, recordings (24–48 hrs), completion threshold (70% + capstone), 6-month access |
| `06_Career_and_Placement_Support.pdf` | Internship/placement guidance (no guarantees), resume reviews, mock interviews |
| `07_General_FAQ_and_Contact.pdf` | Admissions, eligibility, batches, tech support, fallback instructions when info is missing |

### 2. Runtime Conversational RAG (`backend/rag_service.py`)

When the user sends a message to `POST /api/chat`:

1. **Session Memory Lookup** — `RunnableWithMessageHistory` fetches (or initializes) an `InMemoryChatMessageHistory` instance keyed by `session_id` in the server-side `store` dict.
2. **History-Aware Query Reformulation** — `create_history_aware_retriever` checks whether `chat_history` exists:
   - First turn (empty history): passes the raw query directly to the retriever.
   - Follow-up turn (e.g., *"Which one is the most expensive?"*): asks the LLM to rewrite it into a standalone question using prior turns before embedding and searching.
3. **Vector Retrieval** — Searches the persisted `rag_collection` in `RAGBot/chroma_db/` with **`k = 5`** (`search_kwargs={"k": 5}`). *(Note: this fixes the `search_kwarg` typo in the original notebook, which silently fell back to Chroma's default `k = 4`.)*
4. **Grounded Prompting & Generation** — `create_stuff_documents_chain` injects the retrieved chunks and `chat_history` into Albert's system prompt, instructing the LLM to:
   - Answer **only** from the retrieved EduBridge context.
   - Never fabricate fees, discounts, partnerships, credentials, or placement guarantees.
   - Politely direct the user to `admissions@edubridge.example`, `support@edubridge.example`, or `+91 33 4000 2180` if the documents do not contain the answer.
5. **History Update & Response** — The final answer is stored under `session_id` and returned as JSON (`{ "answer": "..." }`). Clearing the chat on the frontend calls `POST /api/chat/reset` and generates a new `session_id`; minimizing/reopening keeps the same session and messages intact.

---

## RAG Working Examples

### Multi-Turn Conversational RAG (Jupyter Notebook)

1. **Initial query with session ID `user_1`:**

![Notebook Query - What courses does EduBridge offer](./assets/rag-query-courses-code.png)

![Notebook Output - Courses response](./assets/rag-query-courses-output.png)

2. **Follow-up query relying on conversation history (resolves *"Which one"* without repeating the subject):**

![Notebook Follow-up - Most expensive course](./assets/rag-query-followup.png)

---

### Albert Chatbot in Action (Website Integration)

| Welcome Message | In-Page Assistant CTA |
| :---: | :---: |
| ![Albert Welcome Message](./assets/albert-welcome.png) | ![Ask Albert to Compare CTA](./assets/albert-compare-cta.png) |

| Refund Policy (Grounded in `04_Refund_and_Cancellation_Policy.pdf`) | Live Classes (Grounded in `02_Course_Catalog.pdf` & `05_Learning_and_Platform_Guide.pdf`) | Completion Certificate (Grounded in `05_Learning_and_Platform_Guide.pdf`) |
| :---: | :---: | :---: |
| ![Albert Refund Policy Answer](./assets/albert-refund-policy.png) | ![Albert Live Classes Answer](./assets/albert-live-classes.png) | ![Albert Certificate Answer](./assets/albert-certificate.png) |

---

## API Endpoints (`backend/main.py`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns RAG readiness, `collection_name`, `vector_count` (`48`), and `active_sessions`. |
| `POST` | `/api/chat` | Runs the conversational RAG chain for `{ "message", "session_id" }`, returning `{ "answer" }`. |
| `POST` | `/api/chat/reset` | Clears in-memory chat history for `{ "session_id" }`. |

```json
// POST /api/chat — Request
{
  "message": "What is your refund policy?",
  "session_id": "550e8400-e29b-41d4-a716-446655440000"
}

// Response
{
  "answer": "EduBridge's policy says you can request a full refund if you apply at least 7 calendar days before the course start date..."
}
```

---

## Project Structure

```text
EduBridgeRAGChatBot/
├── RAGBot/
│   ├── bot.ipynb              # Original RAG ingestion & conversational notebook
│   └── chroma_db/             # Persisted ChromaDB vector store (48 vectors, 3072d)
├── data/
│   └── pdf/                   # 7 EduBridge fictional knowledge base PDFs
├── backend/
│   ├── main.py                # FastAPI server & CORS configuration
│   └── rag_service.py         # Singleton LangChain + ChromaDB conversational RAG service
├── frontend/
│   └── src/
│       ├── components/
│       │   └── AlbertChatbot.jsx  # Floating chat widget with session persistence
│       └── services/
│           └── chatService.js     # Fetch client for /api/chat & /api/chat/reset
├── assets/                    # Diagrams & demo screenshots used in this README
├── pyproject.toml             # Python 3.13 dependencies (managed via uv)
└── uv.lock
```

---

## Running Locally

### Prerequisites
- Python `>=3.13` with [`uv`](https://docs.astral.sh/uv/)
- Node.js `>=18`
- A root `.env` file containing:
  ```env
  OPENAI_API_KEY=your_api_key_here
  ```
  *(Never expose API keys in `frontend/` — `.env` is excluded via `.gitignore`.)*

### 1. Start the FastAPI RAG Backend (from repo root)

```bash
uv run uvicorn backend.main:app --reload --port 8000
```

Verify the backend connected to the existing ChromaDB store:

```bash
curl http://localhost:8000/api/health
```

### 2. Start the React Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` and click the **Albert** button in the bottom-right corner to chat.

---

## Known Notes & Potential Improvements

- **In-memory session store:** `InMemoryChatMessageHistory` lives in process memory (`store = {}`), so chat history resets when the backend restarts. For production, swap in Redis/Postgres or LangGraph persistence.
- **Broad query recall (`k = 5`):** With the existing 48 chunks, broad questions like *"What courses do you offer?"* can miss the fee-schedule chunk containing all 5 course names in a single block (while *"What are the course fees?"* returns all 5 accurately). Adding a summary document or hybrid BM25 + vector retrieval would improve broad-list recall.
- **Legacy LangChain imports:** Matches `RAGBot/bot.ipynb` (`langchain_classic.chains`, `langchain_community.vectorstores.Chroma`, `RunnableWithMessageHistory`, `InMemoryChatMessageHistory`), which emit deprecation warnings in newer LangChain releases.
