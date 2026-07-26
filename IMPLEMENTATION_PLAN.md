# 🤖 AI Season Knowledge Assistant: 6-Way RAG Matrix — Implementation Plan & Documentation

A comprehensive guide and specification for building, evaluating, and deploying a Retrieval-Augmented Generation (RAG) matrix chatbot comparing **3 document chunking strategies** against **2 vector retrieval methods** simultaneously.

---

## 🛠️ Project Tech Stack

* **LLM Ingestion & Generation:** Groq API running `llama-3.1-8b-instant` (Temperature: `0.2`) with seamless fallback to **Mock Inference Mode** when API keys are unassigned.
* **Embedding Model:** `sentence-transformers/all-MiniLM-L6-v2` (384-dimensional dense space, cosine metric).
* **Vector Database:** ChromaDB (3 local persisted directories: `chroma_recursive`, `chroma_character`, `chroma_token`).
* **Backend Framework:** Python 3.11+, FastAPI, LangChain, Uvicorn, Pydantic.
* **Frontend Framework:** React (Vite), Tailwind CSS v4, Axios (Stitch Dark UI / Lumina Synthetica Theme `#090d16`).
* **Deployment Platform:** Split-Stack — **Render** (FastAPI Backend) + **Vercel** (React Frontend).

---

## 📂 Project Directory Structure

```text
AI-Season-RAG/
│
├── IMPLEMENTATION_PLAN.md           # Master architectural specification and setup guide
├── aiseason-document.txt            # Root source knowledge document
│
├── backend/
│   ├── docs/
│   │   └── aiseason-document.txt    # Stage 1 source knowledge file
│   ├── chroma_recursive/            # Persisted DB 1 (Recursive Chunking)
│   ├── chroma_character/            # Persisted DB 2 (Character Fixed Window Chunking)
│   ├── chroma_token/                # Persisted DB 3 (Tiktoken Semantic Token Chunking)
│   │
│   ├── 1_file_conversion.py         # Stage 1: Document Loading & Preprocessing
│   ├── 2_ingestion_pipeline.py      # Stage 2: Multi-Chunking & Vector DB Ingestion
│   ├── 3_retrieval_pipeline.py      # Stage 3: Dual-Retrieval Engine (Similarity & MMR)
│   ├── 4_answer_generation.py       # Stage 4: Groq Llama Prompt Synthesis & Mock Fallback
│   ├── rag.py                       # Master Asynchronous RAG Orchestrator (Runs 6 routes)
│   ├── app.py                       # FastAPI REST Server with CORS & auto-bootstrap
│   │
│   ├── .env                         # Environment configurations (Groq API keys)
│   └── requirements.txt             # Backend python dependencies
│
└── frontend/                        # React Vite Single Page Application
    ├── src/
    │   ├── components/
    │   │   ├── MatrixGrid.jsx       # 3x2 Responsive grid layout container
    │   │   ├── MatrixCard.jsx       # Individual response comparison card with citation drawers
    │   │   ├── StrategyLegend.jsx   # Educational sidebar explaining indexing methodology
    │   │   └── SearchBar.jsx        # Top bar query input with interactive sample prompt chips
    │   ├── App.jsx                  # Main API state bridge & interface controller
    │   ├── index.css                # Lumina Synthetica Dark Theme rules (#090d16) & animations
    │   └── main.jsx                 # DOM React bootstrapper
    ├── package.json
    └── vite.config.js
```

---

## 🐍 Local Virtual Environment Setup (`.venv`)

To ensure complete dependency isolation and reproducibility across different development machines without mutating system Python packages, set up a dedicated virtual environment inside `backend/`:

### 1. Create and Activate Virtual Environment
* **Windows (PowerShell / CMD):**
  ```powershell
  python -m venv backend\.venv
  backend\.venv\Scripts\Activate.ps1
  ```
* **macOS / Linux:**
  ```bash
  python3 -m venv backend/.venv
  source backend/.venv/bin/activate
  ```

### 2. Upgrade Pip & Install Dependencies
With your virtual environment active (or invoking the `.venv` binary directly):
```powershell
# Windows
backend\.venv\Scripts\python.exe -m pip install --upgrade pip
backend\.venv\Scripts\pip.exe install -r backend/requirements.txt

# macOS / Linux
backend/.venv/bin/python -m pip install --upgrade pip
backend/.venv/bin/pip install -r backend/requirements.txt
```

### 3. Verify Module Resolution
Run the following diagnostic check to confirm all key RAG packages resolve cleanly inside `.venv`:
```powershell
backend\.venv\Scripts\python.exe -c "import fastapi, langchain_chroma, langchain_text_splitters, chromadb, langchain_groq; print('All virtual environment dependencies verified!')"
```

---

## 🔬 The 6-Way Evaluation Matrix Explained

When a user submits a question to `POST /api/chat` with payload `{"question": "..."}`, the backend master orchestrator runs the question asynchronously across all **6 possible combinations** of chunkers and ranking algorithms:

| Card / Pipeline | Chunking Strategy | Retrieval Algorithm | Key Tradeoff / Architectural Characteristic |
| :--- | :--- | :--- | :--- |
| **1. Recursive + Sim** | `RecursiveCharacterTextSplitter` (size: 500, overlap: 100) | Cosine Similarity Search ($k=4$) | Hierarchical splitting maintains structural coherence; direct cosine grabs the highest overlapping tokens. |
| **2. Recursive + MMR** | `RecursiveCharacterTextSplitter` (size: 500, overlap: 100) | Maximal Marginal Relevance ($k=4, 2\lambda=0.5$) | Diversity weighting pulls disparate sections (e.g. exceptions, dates) to avoid repetitive chunks. |
| **3. Character + Sim** | `CharacterTextSplitter` (size: 500, overlap: 50) | Cosine Similarity Search ($k=4$) | Strict fixed-character breaks often split sentences or tables in half, leading to fragmented answers. |
| **4. Character + MMR** | `CharacterTextSplitter` (size: 500, overlap: 50) | Maximal Marginal Relevance ($k=4, 2\lambda=0.5$) | May accidentally introduce tangential topics if Character breaks truncate primary semantic keywords. |
| **5. Token + Sim** | `TokenTextSplitter` / Tiktoken (128 tokens, overlap: 24) | Cosine Similarity Search ($k=4$) | Aligns precisely with LLM context windows; ideal for dense technical specifications and bullet lists. |
| **6. Token + MMR** | `TokenTextSplitter` / Tiktoken (128 tokens, overlap: 24) | Maximal Marginal Relevance ($k=4, 2\lambda=0.5$) | Optimal synthesis of semantic completeness and multi-document coverage. |

---

## 🚀 Deployment Guide (Render & Vercel)

### Backend on Render
1. **Repository Link:** Connect your GitHub repository to Render as a **Web Service**.
2. **Root Directory:** Set Root Directory to `backend/` (or run from root with custom start command).
3. **Build Command:** `pip install -r requirements.txt`
4. **Start Command:** `uvicorn app:app --host 0.0.0.0 --port 8000`
5. **Environment Variables:**
   * `GROQ_API_KEY`: Paste your actual Groq key (or leave empty to trigger **Mock Inference Mode**).
6. **Auto-Bootstrapping:** On initial startup, `app.py` automatically checks for the existence of `chroma_recursive/`, `chroma_character/`, and `chroma_token/`. If empty, it triggers `2_ingestion_pipeline.py` on the fly before accepting HTTP requests!

### Frontend on Vercel
1. **Repository Link:** Connect your GitHub repository to Vercel as a **Vite React App**.
2. **Root Directory:** Select `frontend/`.
3. **Build Command:** `npm run build`
4. **Environment Variables:**
   * `VITE_API_BASE_URL`: Point to your Render backend URL (e.g., `https://ai-season-rag-backend.onrender.com`).
5. **CORS Validation:** The FastAPI backend is configured to accept preflight requests from Vercel preview and production domain wildcards.
