"""
Master Asynchronous RAG Orchestrator
Executes user queries concurrently across all 6 matrix configurations (3 Chunkers x 2 Retrievers)
using Python asyncio to provide real-time side-by-side performance evaluation.
"""

import time
import asyncio
import gc
import ctypes
from typing import List, Dict, Any

import importlib
import sys
from pathlib import Path

_dir = str(Path(__file__).resolve().parent)
if _dir not in sys.path:
    sys.path.insert(0, _dir)

try:
    _mod_ret = importlib.import_module("backend.3_retrieval_pipeline" if __package__ else "3_retrieval_pipeline")
    _mod_gen = importlib.import_module("backend.4_answer_generation" if __package__ else "4_answer_generation")
except ModuleNotFoundError:
    _mod_ret = importlib.import_module("3_retrieval_pipeline")
    _mod_gen = importlib.import_module("4_answer_generation")

retrieve_chunks = _mod_ret.retrieve_chunks
generate_answer = _mod_gen.generate_answer
generate_pipeline_insights = _mod_gen.generate_pipeline_insights
is_mock_mode_active = _mod_gen.is_mock_mode_active
_get_chunk_content = _mod_gen._get_chunk_content

# Canonical 6-Way Matrix Definitions
MATRIX_CONFIGURATIONS = [
    {"card_id": "card_1", "strategy": "recursive", "method": "similarity", "label_strategy": "Recursive: Hierarchical Splits", "label_method": "Similarity Search"},
    {"card_id": "card_2", "strategy": "recursive", "method": "mmr",        "label_strategy": "Recursive: Hierarchical Splits", "label_method": "MMR: Diversity-Optimized"},
    {"card_id": "card_3", "strategy": "character", "method": "similarity", "label_strategy": "Character: Fixed Window",      "label_method": "Similarity Search"},
    {"card_id": "card_4", "strategy": "character", "method": "mmr",        "label_strategy": "Character: Fixed Window",      "label_method": "MMR: Diversity-Optimized"},
    {"card_id": "card_5", "strategy": "token",     "method": "similarity", "label_strategy": "Token: Semantic Units",        "label_method": "Similarity Search"},
    {"card_id": "card_6", "strategy": "token",     "method": "mmr",        "label_strategy": "Token: Semantic Units",        "label_method": "MMR: Diversity-Optimized"},
]

def evaluate_pipeline_sync(query: str, config: Dict[str, str]) -> Dict[str, Any]:
    """Synchronous worker performing retrieval and synthesis for a single matrix cell."""
    start_ts = time.time()
    strategy = config["strategy"]
    method = config["method"]
    
    # 1. Retrieve Candidate Chunks
    chunks = retrieve_chunks(query, strategy=strategy, method=method, k=3)
    
    # 2. Synthesize AI Answer
    answer = generate_answer(query, chunks=chunks, strategy=strategy, method=method)
    
    # 3. Generate Evaluation Insight
    insight = generate_pipeline_insights(strategy=strategy, method=method, chunks=chunks, query=query)
    
    elapsed_ms = round((time.time() - start_ts) * 1000, 2)
    
    # Format quote snippets cleanly for UI drawer
    formatted_chunks = []
    for idx, ch in enumerate(chunks, 1):
        snippet = _get_chunk_content(ch)
        formatted_chunks.append({
            "index": idx,
            "quote": snippet if len(snippet) < 320 else snippet[:315] + "...",
            "full_content": snippet,
            "score": ch.get("score", 0.0) if isinstance(ch, dict) else 0.95 - (idx * 0.05),
            "metadata": ch.get("metadata", {}) if isinstance(ch, dict) else getattr(ch, "metadata", {})
        })
        
    return {
        "card_id": config["card_id"],
        "strategy": strategy,
        "method": method,
        "label_strategy": config["label_strategy"],
        "label_method": config["label_method"],
        "answer": answer,
        "insight": insight,
        "retrieved_chunks": formatted_chunks,
        "latency_ms": elapsed_ms,
        "chunk_count": len(chunks)
    }

async def evaluate_pipeline_async(query: str, config: Dict[str, str]) -> Dict[str, Any]:
    """Asynchronous wrapper that offloads blocking I/O to thread pool."""
    return await asyncio.to_thread(evaluate_pipeline_sync, query, config)

async def query_matrix(query: str) -> Dict[str, Any]:
    """
    Master entrypoint: Executes all 6 pipelines via controlled asyncio batching.
    Returns comprehensive evaluation results ready for frontend JSON rendering.
    """
    start_time = time.time()
    
    # 1. Pre-initialize singletons sequentially to avoid concurrent thread race conditions
    try:
        _mod_ret.get_shared_embeddings()
        for strat in ("recursive", "character", "token"):
            _mod_ret.get_vector_store(strat)
    except Exception as e:
        print(f"[Singleton Warmup Warning] {e}")
    
    # 2. Execute vector searches across the 3 chunking strategies in controlled batches
    # (2 cells per strategy at a time) to prevent RAM spikes under 512MB limit
    batch_size = 2
    matrix_results = []
    for i in range(0, len(MATRIX_CONFIGURATIONS), batch_size):
        batch = MATRIX_CONFIGURATIONS[i:i + batch_size]
        tasks = [evaluate_pipeline_async(query, cfg) for cfg in batch]
        batch_results = await asyncio.gather(*tasks)
        matrix_results.extend(batch_results)
    
    total_elapsed_ms = round((time.time() - start_time) * 1000, 2)
    mock_mode = is_mock_mode_active()
    
    response = {
        "status": "success",
        "query": query,
        "execution_mode": "mock_inference" if mock_mode else "groq_gpt_oss_20b",
        "total_latency_ms": total_elapsed_ms,
        "timestamp_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "matrix": list(matrix_results)
    }
    
    # 3. Explicitly invoke garbage collector and release OS memory buffers
    gc.collect()
    try:
        ctypes.CDLL("libc.so.6").malloc_trim(0)
    except Exception:
        pass
    
    return response

if __name__ == "__main__":
    import sys
    test_q = sys.argv[1] if len(sys.argv) > 1 else "When are office hours?"
    print("=" * 70)
    print(f"Executing 6-Way RAG Matrix Test for: '{test_q}'")
    print("=" * 70)
    results = asyncio.run(query_matrix(test_q))
    print(f"Status: {results['status']} | Mode: {results['execution_mode']} | Time: {results['total_latency_ms']} ms")
    for item in results["matrix"]:
        print(f"\n[{item['label_strategy']} + {item['label_method']}] ({item['latency_ms']} ms)")
        print(f"  Answer:  {item['answer'][:120]}...")
        print(f"  Insight: {item['insight']}")
