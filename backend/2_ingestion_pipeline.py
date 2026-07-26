"""
Stage 2: Multi-Chunking & Vector Index Ingestion Pipeline
Executes three independent chunking strategies across loaded documents and persists them into 3 distinct ChromaDB vector databases.
Supports auto-bootstrapping for seamless server deployment on Render and graceful offline bypass with strict memory caching.
"""

import os
import shutil
import functools
from pathlib import Path
from typing import List

from langchain_text_splitters import (
    RecursiveCharacterTextSplitter,
    CharacterTextSplitter,
    TokenTextSplitter
)
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

from dotenv import load_dotenv
import importlib
try:
    _mod = importlib.import_module("backend.1_file_conversion" if __package__ else "1_file_conversion")
except ModuleNotFoundError:
    _mod = importlib.import_module("1_file_conversion")
load_documents = _mod.load_documents

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
CHROMA_RECURSIVE_DIR = BASE_DIR / "chroma_recursive"
CHROMA_CHARACTER_DIR = BASE_DIR / "chroma_character"
CHROMA_TOKEN_DIR = BASE_DIR / "chroma_token"

EMBEDDING_MODEL_NAME = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")

@functools.lru_cache(maxsize=1)
def get_embedding_model():
    """Initializes local HuggingFace embedding generator (384 dimensions) with LRU caching."""
    return HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL_NAME)

def ingest_strategy(documents, splitter, output_dir: Path, strategy_name: str, embedding_model):
    """Splits documents and persists vector embeddings into targeted Chroma DB."""
    print(f"\n[Ingesting -> {strategy_name}] Running text splitter...")
    chunks = splitter.split_documents(documents)
    
    for idx, chunk in enumerate(chunks):
        chunk.metadata.update({
            "chunk_id": f"{strategy_name}_{idx}",
            "strategy": strategy_name,
            "chunk_size_chars": len(chunk.page_content)
        })

    print(f"[{strategy_name}] Generated {len(chunks)} total chunks. Persisting to {output_dir.name}...")
    
    if output_dir.exists():
        shutil.rmtree(output_dir, ignore_errors=True)
    output_dir.mkdir(parents=True, exist_ok=True)
    
    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory=str(output_dir),
        collection_name=f"aiseason_{strategy_name}"
    )
        
    print(f"[{strategy_name}] Success! Ingested {len(chunks)} vectors into {output_dir.name}.")
    return vectorstore

def run_ingestion_pipeline():
    """Executes full multi-chunking matrix ingestion across all 3 strategies."""
    print("=" * 70)
    print("AI Season RAG Pipeline — Stage 2: Multi-Chunking & Vector Ingestion")
    print("=" * 70)
    
    documents = load_documents()
    if not documents:
        print("[Error] Ingestion aborted: No source documents available in backend/docs/")
        return False
        
    print(f"[Model Init] Loading embedding model: {EMBEDDING_MODEL_NAME}")
    embedding_model = get_embedding_model()

    recursive_splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100,
        separators=["\n\n", "\n", " ", ""],
        add_start_index=True
    )
    ingest_strategy(documents, recursive_splitter, CHROMA_RECURSIVE_DIR, "recursive", embedding_model)

    character_splitter = CharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50,
        separator="\n\n",
        add_start_index=True
    )
    ingest_strategy(documents, character_splitter, CHROMA_CHARACTER_DIR, "character", embedding_model)

    try:
        token_splitter = TokenTextSplitter(
            chunk_size=128,
            chunk_overlap=24,
            encoding_name="cl100k_base"
        )
        ingest_strategy(documents, token_splitter, CHROMA_TOKEN_DIR, "token", embedding_model)
    except Exception as e:
        print(f"[Warning] Tiktoken TokenTextSplitter failed ({str(e)}). Falling back to approximate token chunking.")
        fallback_token_splitter = RecursiveCharacterTextSplitter(
            chunk_size=500,
            chunk_overlap=100
        )
        ingest_strategy(documents, fallback_token_splitter, CHROMA_TOKEN_DIR, "token", embedding_model)

    print("\n[Complete] All 3 vector databases initialized and persisted successfully!")
    return True

def check_and_ingest_if_empty():
    """
    Checks whether the 3 ChromaDB directories exist and contain indexed files.
    If missing or empty, triggers run_ingestion_pipeline() automatically on startup.
    """
    required_dirs = [CHROMA_RECURSIVE_DIR, CHROMA_CHARACTER_DIR, CHROMA_TOKEN_DIR]
    needs_ingestion = False
    
    for d in required_dirs:
        if not d.exists() or not any(d.iterdir()):
            needs_ingestion = True
            print(f"[Auto-Bootstrap Alert] Vector index missing or empty at {d.name}.")
            break
            
    if needs_ingestion:
        print("[Auto-Bootstrap] Starting automatic multi-strategy vector ingestion...")
        run_ingestion_pipeline()
    else:
        print("[Auto-Bootstrap] All 3 vector databases verified! No ingestion required.")

if __name__ == "__main__":
    run_ingestion_pipeline()
