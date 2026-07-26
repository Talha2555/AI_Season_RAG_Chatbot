import React from 'react';
import MatrixCard from './MatrixCard';
import SearchBar from './SearchBar';

export default function MatrixGrid({ matrixResults, isLoading, activeQuery, onSearch, executionMode, totalLatencyMs, error }) {
  // Skeleton placeholders during calculation
  const skeletonArray = Array.from({ length: 6 }, (_, i) => ({ id: `skel_${i}` }));
  const displayList = isLoading || !matrixResults ? skeletonArray : matrixResults;
  const isCardLoading = isLoading || !matrixResults;

  // Calculate shortest execution latency among active evaluation cards for the glowing ⚡ Fastest badge
  const minLatency = (!isCardLoading && matrixResults && matrixResults.length > 0)
    ? Math.min(...matrixResults.map(item => typeof item.latency_ms === 'number' && item.latency_ms > 0 ? item.latency_ms : Infinity))
    : Infinity;

  return (
    <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#090d16] flex flex-col p-5 md:p-8">
      <div className="max-w-[1400px] mx-auto w-full flex-1 flex flex-col pt-2 md:pt-4">
        
        {/* Streamlined Chat-First Prompt Hero Area with Systemic Accent Badge */}
        <div className="mb-8 w-full flex flex-col items-center justify-center text-center">
          <div className="mb-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest accent-badge-glow text-indigo-200 inline-flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              6-WAY RAG COMPARISON MATRIX
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-4 tracking-tight">
            Compare Pipeline Precision with <span className="accent-text-gradient font-black">Multi-Retrieval AI</span>
          </h1>
          <SearchBar 
            activeQuery={activeQuery} 
            onSearch={onSearch} 
            isLoading={isLoading} 
          />
        </div>

        {/* Compact Status Indicator Bar */}
        <div className="mb-5 flex flex-wrap justify-between items-center text-xs text-slate-400 border-b border-slate-800/80 pb-3 px-1 gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Target Query:</span>
            <span className="font-mono text-indigo-300 font-semibold truncate max-w-md md:max-w-xl" title={activeQuery}>
              "{activeQuery || "When are office hours?"}"
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {totalLatencyMs > 0 && !isCardLoading && (
              <span className="text-emerald-400 font-semibold flex items-center gap-1 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                <span className="material-symbols-outlined text-[14px]" data-icon="timer">timer</span>
                Total Latency: {totalLatencyMs} ms
              </span>
            )}
            {executionMode && (
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                executionMode.includes("mock") ? "bg-purple-950/40 text-purple-300 border-purple-500/30" : "bg-indigo-950/40 text-indigo-300 border-indigo-500/30"
              }`}>
                Engine: {executionMode === "mock_inference" ? "Mock Mode" : "Groq Llama-3.1-8B"}
              </span>
            )}
          </div>
        </div>

        {/* Error Boundary Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/60 text-red-200 border border-red-800/80 flex items-center gap-3 shadow-md">
            <span className="material-symbols-outlined text-2xl text-red-400 shrink-0" data-icon="error">error</span>
            <div className="text-xs">
              <span className="font-bold block text-red-300">Evaluation Interrupted</span>
              <p className="opacity-90 leading-relaxed mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* 3x2 Responsive Chat Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 pb-16 flex-1 items-stretch">
          {displayList.map((item, index) => {
            const isFastest = !isCardLoading && typeof item.latency_ms === 'number' && item.latency_ms === minLatency && item.latency_ms > 0;
            return (
              <div key={item.card_id || item.id || index} className="h-full">
                <MatrixCard 
                  item={item} 
                  isLoading={isCardLoading}
                  isFastest={isFastest}
                />
              </div>
            );
          })}
        </div>

        {/* Minimal Footer */}
        <footer className="mt-auto pt-6 border-t border-slate-800/60 text-center text-[11px] text-slate-500 flex flex-wrap justify-between items-center px-2">
          <span>AI Season Knowledge Assistant — 6-Way RAG Comparison</span>
          <span className="font-mono text-slate-400">Theme: Lumina Plasma (#090d16)</span>
        </footer>

      </div>
    </main>
  );
}
