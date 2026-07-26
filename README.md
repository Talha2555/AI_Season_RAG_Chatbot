# 🤖 AI Season Knowledge Assistant: 6-Way RAG Comparison Matrix

<p align="center">
  <strong>A production-grade, side-by-side benchmarking platform evaluating 3 document chunking architectures against 2 dense semantic retrieval algorithms simultaneously.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python Version"/>
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" alt="LangChain"/>
  <img src="https://img.shields.io/badge/ChromaDB-FF6C37?style=for-the-badge&logo=chroma&logoColor=white" alt="ChromaDB"/>
  <img src="https://img.shields.io/badge/Groq-Llama--3.1--8B-F55036?style=for-the-badge&logo=groq&logoColor=white" alt="Groq LLM"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4"/>
</p>

---

## 🌟 Executive Summary

The **AI Season Knowledge Assistant** is an advanced interactive RAG (Retrieval-Augmented Generation) testbed and chat application. Traditional RAG setups force developers to blind-guess a single parsing and ranking methodology. This repository overcomes that limitation by running a concurrent 6-way evaluation matrix across every query.

Whenever a user submits a prompt, the FastAPI backend orchestrates parallel query interrogation across **3 isolated ChromaDB vector indexes** (each ingested under a distinct chunking strategy) and applies **2 different ranking algorithms** (Dense Cosine Similarity vs. Maximal Marginal Relevance). The React frontend displays the 6 resulting LLM answers, latency metrics, similarity score badges, and architectural critiques side-by-side in real-time.

---

## 🛠️ Technology Stack

| Layer | Technologies & Models | Description |
| :--- | :--- | :--- |
| **LLM Inference** | **Groq API (`llama-3.1-8b-instant`)** | Low-latency synthesis engine running at Temperature `0.2` for deterministic QA without introductory boilerplate. Includes automatic dynamic **Mock Inference Mode** when working offline or without API keys. |
| **Embeddings** | **HuggingFace (`all-MiniLM-L6-v2`)** | Local sentence transformer mapping source text into a dense 384-dimensional vector space. |
| **Vector Storage** | **ChromaDB (Local Persisted Indexes)** | Maintains 3 separate vector databases (`chroma_recursive/`, `chroma_character/`, `chroma_token/`). Features automatic startup bootstrapping if databases are missing or unindexed. |
| **Backend Framework**| **Python 3.11+, FastAPI, LangChain** | High-concurrency REST server featuring asynchronous thread execution across all 6 target configurations and standard modular LangChain parsers. |
| **Frontend UI/UX** | **React (Vite), Tailwind CSS v4, Axios** | Responsive 3x2 evaluation grid styled in our custom **Lumina Plasma** cybernetic theme (`#090d16`). Highlights lowest computational execution time with an automated glowing `⚡ Fastest` route badge and similarity score pills. |

---

## 📂 Project Structure

```text
RAG_Chatbot/
│
├── README.md                      # Canonical project overview & deployment manual
├── IMPLEMENTATION_PLAN.md         # Comprehensive engineering roadmap & architectural design
├── .gitignore                     # Production-ready exclusion rules for secrets, DBs, and venvs
│
├── backend/                       # FastAPI Server & Python ML Ingestion Pipelines
│   ├── app.py                     # Main server entry point (CORS & Auto-Bootstrapping)
│   ├── rag.py                     # 6-way concurrency RAG pipeline orchestrator
│   ├── 1_file_conversion.py       # Stage 1: Document loading & whitespace normalization
│   ├── 2_ingestion_pipeline.py    # Stage 2: Multi-strategy chunking & ChromaDB vector ingestion
│   ├── 3_retrieval_pipeline.py    # Stage 3: Dual-retrieval ranking (Cosine vs. MMR)
│   ├── 4_answer_generation.py     # Stage 4: Groq Llama-3 synthesis & Mock QA engine
│   ├── requirements.txt           # Modern standard LangChain standalone dependency list
│   └── docs/                      # Corpus root (contains aiseason-document.txt)
│
└── frontend/                      # React (Vite) Single Page Benchmarking Client
    ├── package.json               # Frontend dependencies and npm script bindings
    ├── vite.config.js             # Local Vite deployment configurations
    └── src/
        ├── App.jsx                # Application wrapper, header branding, and API state handler
        ├── index.css              # Lumina Plasma CSS tokens & custom utility animations
        └── components/
            ├── MatrixGrid.jsx     # Responsive 3x2 evaluation layout & latency comparator
            ├── MatrixCard.jsx     # Individual RAG output card with expandable context drawer
            ├── SearchBar.jsx      # Hero query input box & interactive sample chips
            └── StrategyLegend.jsx # Zero-overlap left sidebar displaying RAG specifications
```

---

## 🚀 Local Setup & Installation Guide

### 1. Prerequisites & Repository Cloning
Ensure you have **Python 3.11+** and **Node.js 18+** installed on your machine.
```bash
git clone https://github.com/YourUsername/AI-Season-RAG-Matrix.git
cd AI-Season-RAG-Matrix
```

### 2. Backend Environment Setup (`.venv`)
We strongly advise running all Python services inside an isolated virtual environment (`.venv`) to prevent library dependency collisions.

```bash
# Navigate to backend and generate virtual environment
cd backend
python -m venv .venv

# Activate environment (Windows PowerShell)
.\.venv\Scripts\Activate.ps1

# Activate environment (Unix / macOS / Linux)
# source .venv/bin/activate

# Upgrade pip & install modern standalone LangChain and RAG packages
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Environment Variable Configuration (`.env`)
Inside the `backend/` directory, create a `.env` file containing your Groq API key:
```ini
# backend/.env
GROQ_API_KEY="gsk_your_actual_groq_api_key_here"
GROQ_MODEL="llama-3.1-8b-instant"
EMBEDDING_MODEL="sentence-transformers/all-MiniLM-L6-v2"
```
> [!TIP]
> **Mock Inference Mode**: If you do not have a Groq API key or leave `GROQ_API_KEY` empty, the system automatically falls back to a **Dynamic Query-Aware Mock QA Engine**, simulating algorithmic truncations and diverse MMR responses out of the box!

### 4. Vector DB Ingestion Pipeline
Build and populate the three isolated ChromaDB vector stores directly from the documentation corpus:
```bash
python 2_ingestion_pipeline.py
```
*Expected Terminal Output:*
```text
======================================================================
AI Season RAG Pipeline — Stage 2: Multi-Chunking & Vector Ingestion
======================================================================
[Model Init] Loading embedding model: sentence-transformers/all-MiniLM-L6-v2
[recursive] Success! Ingested 156 vectors into chroma_recursive.
[character] Success! Ingested 127 vectors into chroma_character.
[token] Success! Ingested 105 vectors into chroma_token.
[Complete] All 3 vector databases initialized and persisted successfully!
```

### 5. Running Local Development Servers
Launch both development servers in parallel terminal sessions:

#### Terminal 1: FastAPI Backend Server
```bash
cd backend
.\.venv\Scripts\uvicorn.exe app:app --reload --port 8000
```
*Verify live Interactive Swagger API Documentation at: http://127.0.0.1:8000/docs*

#### Terminal 2: React Vite Frontend Client
```bash
cd frontend
npm install
npm run dev
```
*Open your browser and navigate to: http://localhost:5173*

---

## 🔬 Architecture & 6-Way Matrix Breakdown

The core comparative benchmark evaluates how document formatting directly changes Large Language Model hallucination rates and contextual accuracy:

```mermaid
graph TD
    Q[User Prompt Query] --> M[Backend Concurrency Orchestrator]
    M --> R_DB[(Chroma: Recursive<br/>156 Chunks)]
    M --> C_DB[(Chroma: Character<br/>127 Chunks)]
    M --> T_DB[(Chroma: Tiktoken<br/>105 Chunks)]
    
    R_DB --> RS[1. Cosine Similarity] & RM[2. MMR Diversity]
    C_DB --> CS[3. Cosine Similarity] & CM[4. MMR Diversity]
    T_DB --> TS[5. Cosine Similarity] & TM[6. MMR Diversity]
    
    RS & RM & CS & CM & TS & TM --> LLM[Groq Llama-3.1-8B-Instant<br/>Preamble-Free Direct QA Synthesis]
    LLM --> UI[React 3x2 Lumina Plasma Comparison Grid]
```

### Comparative Pipeline Evaluation Specifications

| Route # | Chunking Strategy | Retrieval Algorithm | Algorithmic Trait & Tradeoff Analysis |
| :---: | :--- | :--- | :--- |
| **1** | **Recursive** (500c / 100 overlap) | **Cosine Similarity** ($k=4$) | Hierarchical splitting preserves natural prose paragraph grammar; simple distance ranking captures high keyword alignment but frequently extracts repetitive intro sentences. |
| **2** | **Recursive** (500c / 100 overlap) | **MMR Ranking** ($\lambda=0.5$) | Maximal Marginal Relevance penalizes redundant paragraph fetches and expands conceptual variety to surface important secondary policy exceptions. |
| **3** | **Character** (500c / 50 overlap) | **Cosine Similarity** ($k=4$) | Strict fixed-length breaks forcefully slice compound expressions and terminology midway through semantic boundaries, causing conversational context clipping. |
| **4** | **Character** (500c / 50 overlap) | **MMR Ranking** ($\lambda=0.5$) | High variance weighting pulls widely dispersed excerpts across the corpus, offsetting the severe context fragmentation caused by rigid character window limits. |
| **5** | **Token / Tiktoken** (128t / 24 overlap)| **Cosine Similarity** ($k=4$) | Direct structural alignment with Llama-3 tokenization dictionaries ensures complete technical propositions without unnecessary token overlap clutter. |
| **6** | **Token / Tiktoken** (128t / 24 overlap)| **MMR Ranking** ($\lambda=0.5$) | **🏆 Best Overall Benchmark**: Semantic token boundaries maintain flawless factual precision while MMR variance extracts both core primary assertions and edge-case exceptions. |

---

## 🌐 Production Deployment Guide

The application follows a resilient **Split-Stack Architecture**, engineered for seamless zero-config cloud deployments.

### Backend Deployment (Render)
1. Register and log into [Render](https://render.com/).
2. Select **New Web Service** and bind your GitHub repository.
3. Configure target Build and Execution settings:
   * **Root Directory**: `backend`
   * **Build Command**: `pip install torch --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements.txt` *(Note: Using the CPU-only PyTorch wheel reduces build time from 15 minutes to < 2 minutes)*
   * **Start Command**: `uvicorn app:app --host 0.0.0.0 --port $PORT`
4. Under **Environment Variables**, insert the following:
   * `GROQ_API_KEY`: `your_actual_groq_api_key_here`
   * `EMBEDDING_MODEL`: `sentence-transformers/all-MiniLM-L6-v2`
   * `MALLOC_TRIM_THRESHOLD_`: `100000` *(Critical for preventing out-of-memory crashes on the 512MB Free Tier)*
5. Deploy Web Service!
   > [!IMPORTANT]
   > **Auto-Bootstrapping**: Because local ChromaDB folders (`chroma_*`) are ignored via `.gitignore`, `app.py` automatically detects empty database paths on Render startup and executes Stage 2 (`2_ingestion_pipeline.py`) seamlessly before receiving HTTP traffic!

### Frontend Deployment (Vercel)
1. Register and log into [Vercel](https://vercel.com/).
2. Select **Add New Project** and import your repository.
3. Set the **Root Directory** override to `frontend`.
4. Under **Environment Variables**, map your live Render backend endpoint:
   * `VITE_API_BASE_URL`: `https://your-backend-app.onrender.com`
5. Click **Deploy**. Vercel will bundle the React application via Vite and route all comparative benchmarking inference calls directly to your remote Render RAG server!

---

<p align="center">
  <small>Designed and engineered for the <strong>AI Season Bootcamp</strong> evaluation standard. Built with standard modular LangChain pipelines and Lumina Plasma styling.</small>
</p>
