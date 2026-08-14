"""
FastAPI REST Server for AI Season 6-Way RAG Matrix
Features automatic vector DB bootstrapping on server startup and clean CORS configuration
for seamless deployment across Render and Vercel with strict 512MB RAM optimization.
"""

import os
# Restrict background worker threads to stay under Render's 512MB RAM limit
os.environ["OMP_NUM_THREADS"] = "1"
os.environ["MKL_NUM_THREADS"] = "1"
os.environ["OPENBLAS_NUM_THREADS"] = "1"
os.environ["VECLIB_MAXIMUM_THREADS"] = "1"
os.environ["NUMEXPR_NUM_THREADS"] = "1"
os.environ["TOKENIZERS_PARALLELISM"] = "false"

import torch
torch.set_num_threads(1)

import uvicorn
import functools
from pathlib import Path
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import importlib
import sys

_dir = str(Path(__file__).resolve().parent)
if _dir not in sys.path:
    sys.path.insert(0, _dir)

try:
    _mod_rag = importlib.import_module("backend.rag" if __package__ else "rag")
    _mod_ret = importlib.import_module("backend.3_retrieval_pipeline" if __package__ else "3_retrieval_pipeline")
    _mod_ing = importlib.import_module("backend.2_ingestion_pipeline" if __package__ else "2_ingestion_pipeline")
    _mod_gen = importlib.import_module("backend.4_answer_generation" if __package__ else "4_answer_generation")
except ModuleNotFoundError:
    _mod_rag = importlib.import_module("rag")
    _mod_ret = importlib.import_module("3_retrieval_pipeline")
    _mod_ing = importlib.import_module("2_ingestion_pipeline")
    _mod_gen = importlib.import_module("4_answer_generation")

query_matrix = _mod_rag.query_matrix
check_and_ingest_if_empty = _mod_ing.check_and_ingest_if_empty
is_mock_mode_active = _mod_gen.is_mock_mode_active

@functools.lru_cache(maxsize=3)
def get_lazy_vector_store(strategy: str):
    """Lazy-loaded helper accessing cached Chroma DB collection connections without startup overhead."""
    return _mod_ret.get_vector_store(strategy)

app = FastAPI(
    title="AI Season Knowledge Assistant RAG API",
    description="6-Way evaluation matrix comparing 3 chunking strategies against 2 vector retrieval ranking algorithms simultaneously.",
    version="1.0.0"
)

# Enable CORS for frontend applications (Vite localhost, Vercel preview & production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    question: str = Field(..., example="When are office hours?", description="The natural language query to evaluate across all 6 RAG pipelines.")

import gc
import ctypes

def _force_memory_cleanup():
    """Forces Python garbage collection and returns freed memory arenas back to the OS."""
    gc.collect()
    try:
        ctypes.CDLL("libc.so.6").malloc_trim(0)
    except Exception:
        pass

@app.on_event("startup")
async def startup_bootstrap_check():
    print("=" * 70)
    print("AI Season RAG Backend Server Startup — Status Check")
    print(f"PyTorch Thread Limit Constrained to: {torch.get_num_threads()} Thread(s)")
    print("=" * 70)
    try:
        check_and_ingest_if_empty()
        print("[Startup Validated] All vector index directories ready for inference!")
    except Exception as e:
        print(f"[Startup Warning] Auto-bootstrap check encountered an issue: {str(e)}")
    finally:
        # Force immediate RAM cleanup after startup checks finish
        _force_memory_cleanup()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()

# Single, Clean Root Health Endpoint
@app.get("/", summary="Root Health Check", tags=["System"])
async def root():
    return {
        "name": "AI Season Knowledge Assistant API",
        "version": "1.0.0",
        "status": "online",
        "endpoints": {
            "query_matrix": "POST /api/chat",
            "health_check": "GET /health"
        }
    }

@app.get("/health", summary="Health Check & System Status", tags=["System"])
async def health_check():
    return {"status": "ok"}

@app.post("/api/chat", summary="Execute 6-Way RAG Comparison", tags=["Inference"])
async def handle_chat_matrix(request: QueryRequest):
    clean_question = request.question.strip()
    if not clean_question:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The 'question' parameter cannot be empty or solely whitespace."
        )
        
    try:
        results = await query_matrix(clean_question)
        return results
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Pipeline inference failure: {str(e)}"
        )
    finally:
        _force_memory_cleanup()

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    print(f"Starting AI Season RAG Backend Server on port {port}...")
    # Disabled reload=True to conserve RAM in cloud environment
    uvicorn.run("app:app", host="0.0.0.0", port=port, reload=False)