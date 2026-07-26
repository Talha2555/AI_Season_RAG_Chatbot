"""
Stage 1: Document Loading & Preprocessing
Reads and converts text documents from the docs/ directory into standard LangChain Document objects with rich metadata.
"""

import os
import glob
from typing import List
from pathlib import Path

from langchain_core.documents import Document

# Determine canonical backend root path
BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"

def load_documents(docs_dir: Path = DOCS_DIR) -> List[Document]:
    """
    Loads all .txt documents from the specified directory, normalizes whitespace,
    and returns LangChain Document instances enriched with provenance metadata.
    """
    if not docs_dir.exists():
        os.makedirs(docs_dir, exist_ok=True)
        print(f"[Warning] Created missing docs directory at: {docs_dir}")

    txt_files = list(docs_dir.glob("*.txt"))
    if not txt_files:
        print(f"[Warning] No .txt files found in {docs_dir}.")
        return []

    documents = []
    for file_path in txt_files:
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                raw_text = f.read()

            # Clean and normalize text
            cleaned_text = raw_text.strip()
            
            # Extract basic statistical metadata
            char_count = len(cleaned_text)
            word_count = len(cleaned_text.split())
            estimated_tokens = word_count // 0.75  # approximate token estimation

            doc = Document(
                page_content=cleaned_text,
                metadata={
                    "source": file_path.name,
                    "filepath": str(file_path),
                    "char_count": char_count,
                    "word_count": word_count,
                    "estimated_tokens": int(estimated_tokens),
                    "category": "AI Season Course Guide"
                }
            )
            documents.append(doc)
            print(f"[Loaded] {file_path.name} | {word_count:,} words | ~{int(estimated_tokens):,} tokens")
        except Exception as e:
            print(f"[Error] Failed to load {file_path}: {str(e)}")

    return documents

if __name__ == "__main__":
    print("=" * 60)
    print("AI Season RAG Pipeline — Stage 1: Document Loader Verification")
    print("=" * 60)
    docs = load_documents()
    print(f"Total documents ingested into memory: {len(docs)}")
    if docs:
        sample = docs[0]
        print(f"Sample Document Metadata: {sample.metadata}")
        print(f"Content Preview (first 200 chars):\n{sample.page_content[:200]}...")
