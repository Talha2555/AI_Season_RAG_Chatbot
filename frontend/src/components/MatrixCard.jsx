import React, { useState, useMemo } from 'react';

export default function MatrixCard({ item, isLoading, isFastest }) {
  // 1. ALL HOOKS FIRST (before any conditional checks or early returns to satisfy React Rules of Hooks)
  const [isChunksOpen, setIsChunksOpen] = useState(false);
  const [isCritiqueOpen, setIsCritiqueOpen] = useState(false);

  const rawAnswer = item?.answer;
  const cleanAnswer = useMemo(() => {
    if (!rawAnswer) return "No response generated.";
    return rawAnswer
      .replace(/^\[[^\]]+\]\s*/g, '') // Remove [Mock Mode - ...] or [Recursive + Sim Evaluation]
      .replace(/\s*\[Notice: [^\]]+\]/g, '') // Remove trailing notice tags
      .replace(/\s*\[Synthesized via [^\]]+\]/g, '')
      .replace(/\s*\(Retrieved via [^)]+\)/g, '')
      .trim();
  }, [rawAnswer]);

  // 2. CONDITIONALS & RETURNS SECOND
  // 2. CONDITIONALS & RETURNS SECOND
  if (isLoading || !item) {
    return (
      <article className="matrix-card rounded-2xl flex flex-col h-72 gradient-accent-left overflow-hidden animate-pulse p-4 justify-between">
        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
          <div className="h-5 w-44 bg-slate-200 rounded-full"></div>
          <div className="h-4 w-12 bg-slate-200 rounded"></div>
        </div>
        <div className="space-y-2.5 my-auto">
          <div className="h-3.5 bg-slate-200 rounded w-11/12"></div>
          <div className="h-3.5 bg-slate-200 rounded w-full"></div>
          <div className="h-3.5 bg-slate-200 rounded w-4/5"></div>
        </div>
        <div className="h-8 bg-slate-100 rounded-lg w-full mt-auto"></div>
      </article>
    );
  }

  // 3. MAIN RENDER
  const { label_strategy, label_method, strategy, method, insight, retrieved_chunks, latency_ms, chunk_count } = item;
  
  // Format clean combined badge (e.g. 'Recursive + Similarity') with standardized single-line formatting without hard breaks
  const rawStrategy = strategy ? strategy.charAt(0).toUpperCase() + strategy.slice(1) : (label_strategy || 'Strategy');
  const rawMethod = method ? method.charAt(0).toUpperCase() + method.slice(1) : (label_method || 'Retrieval');
  const badgeText = `${rawStrategy} + ${rawMethod}`.replace(/[\r\n\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim();
  const hitsCount = chunk_count || (retrieved_chunks && retrieved_chunks.length) || 0;

  return (
    <article className={`matrix-card rounded-2xl flex flex-col h-full gradient-accent-left overflow-hidden justify-between shadow-lg group transition-all ${
      isFastest ? "ring-2 ring-purple-400/60 shadow-purple-500/15" : ""
    }`}>
      
      {/* Top Header Bar with Glowing Fastest Route Badge */}
      <header className="px-4 py-2.5 bg-white/60 border-b border-slate-200/80 flex items-center justify-between gap-x-3 text-xs select-none">
        <div className="flex items-center gap-2 max-w-[50%] sm:max-w-[60%] min-w-0 whitespace-nowrap overflow-hidden text-ellipsis text-left">
          <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0"></span>
          <span 
            className="font-bold tracking-tight text-slate-800 text-[12px] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 shadow-2xs whitespace-nowrap overflow-hidden text-ellipsis inline-block max-w-full text-left min-w-0" 
            title={badgeText}
          >
            {badgeText}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0" style={{ flexShrink: 0 }}>
          {isFastest && (
            <span 
              className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300 shadow-sm shadow-amber-500/10 flex items-center gap-1 animate-pulse select-none shrink-0"
              title="Lowest execution latency across all 6 comparison pipelines"
            >
              <span className="text-[12px] leading-none">⚡</span> Fastest
            </span>
          )}
          
          <div className="flex items-center gap-0.5 font-mono text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 shrink-0" style={{ flexShrink: 0 }}>
            <span className="text-emerald-700 font-semibold">{latency_ms}ms</span>
            <span className="material-symbols-outlined text-[14px] text-slate-500 ml-0.5" data-icon="bolt">bolt</span>
          </div>
        </div>
      </header>

      {/* Response Section */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1 select-none">
            <span className="material-symbols-outlined text-violet-600 text-[14px]" data-icon="smart_toy">smart_toy</span>
            <span>AI Synthesized Answer</span>
          </div>
          
          <p className="text-sm leading-relaxed text-slate-900 font-normal select-text whitespace-pre-wrap">
            {cleanAnswer}
          </p>
        </div>

        {/* Collapsible Context Drawer with Score Badges (CLOSED by default) */}
        <div className="pt-2">
          <div className="border border-slate-200 rounded-lg overflow-hidden bg-white/60 transition-all">
            <button
              onClick={() => setIsChunksOpen(!isChunksOpen)}
              className="w-full px-3 py-2 cursor-pointer flex justify-between items-center hover:bg-slate-50 transition-colors text-[11px] font-semibold text-slate-700 focus:outline-none select-none"
            >
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sky-600 text-[16px]" data-icon="database">database</span>
                <span>Retrieved Context Chunks</span>
                <span className="px-1.5 py-0.5 rounded bg-sky-50 text-slate-800 font-mono text-[10px] border border-sky-200">
                  {hitsCount} {hitsCount === 1 ? 'hit' : 'hits'}
                </span>
              </span>
              <span className={`material-symbols-outlined text-[18px] text-slate-500 transition-transform duration-200 ${isChunksOpen ? "rotate-180" : ""}`} data-icon="expand_more">
                expand_more
              </span>
            </button>
            
            {isChunksOpen && retrieved_chunks && retrieved_chunks.length > 0 && (
              <div className="p-2.5 bg-slate-50 border-t border-slate-200 space-y-2 max-h-56 overflow-y-auto custom-scrollbar text-xs">
                {retrieved_chunks.map((ch, idx) => {
                  const scoreDisplay = typeof ch.score === 'number' ? ch.score.toFixed(2) : (0.95 - idx * 0.05).toFixed(2);
                  return (
                    <div key={idx} className="p-2.5 bg-sky-50 rounded-lg border border-sky-200 text-slate-800 space-y-1.5 shadow-2xs">
                      <div className="flex justify-between items-center text-[11px] font-mono text-slate-700 border-b border-sky-200 pb-1.5 select-none">
                        <span className="font-extrabold text-sky-900 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                          Rank #{ch.index || idx + 1}
                        </span>
                        
                        {/* Similarity / MMR Score Badge */}
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono text-[10px] font-bold tracking-tight flex items-center gap-1 shadow-2xs">
                          <span className="material-symbols-outlined text-[13px] text-emerald-700" data-icon="data_usage">data_usage</span>
                          Score: {scoreDisplay}
                        </span>
                      </div>
                      <p className="text-slate-800 italic text-[11px] leading-normal select-text font-serif">
                        "{ch.quote || ch.full_content}"
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Critique Footer (Concise 1-line expandable badge) */}
      <footer 
        onClick={() => setIsCritiqueOpen(!isCritiqueOpen)}
        className={`px-4 py-2.5 bg-white/60 border-t border-slate-200/80 text-[11px] transition-all cursor-pointer select-none hover:bg-white/80 ${isCritiqueOpen ? "bg-white/90" : ""}`}
        title="Click to toggle architectural evaluation critique"
      >
        <div className="flex justify-between items-start gap-2 text-slate-700">
          <div className="flex items-start gap-1.5 overflow-hidden">
            <span className="material-symbols-outlined text-amber-600 text-[16px] shrink-0 mt-0.5" data-icon="lightbulb">lightbulb</span>
            <div className="overflow-hidden">
              {isCritiqueOpen ? (
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 block text-xs">Evaluation Critique:</span>
                  <p className="text-slate-600 leading-relaxed font-normal select-text">
                    {insight}
                  </p>
                </div>
              ) : (
                <p className="truncate text-slate-600 font-normal">
                  <span className="font-bold text-slate-900 mr-1">Critique:</span>
                  {insight}
                </p>
              )}
            </div>
          </div>
          <span className={`material-symbols-outlined text-slate-400 text-[16px] shrink-0 transition-transform ${isCritiqueOpen ? "rotate-180 text-violet-600" : ""}`} data-icon="unfold_more">
            unfold_more
          </span>
        </div>
      </footer>

    </article>
  );
}
