import React, { useState } from 'react';

export default function StrategyLegend() {
  const [activeTab, setActiveTab] = useState('chunking');

  return (
    <aside className="w-72 xl:w-80 flex-shrink-0 bg-[#0c111d] border-r border-slate-800/80 flex flex-col h-[calc(100vh-4rem)] overflow-hidden hidden md:flex select-none z-30 shadow-md">
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 shrink-0">
        <h2 className="text-xs xl:text-sm font-extrabold text-slate-100 flex items-center gap-2 tracking-wider uppercase">
          <span className="material-symbols-outlined text-indigo-400 text-lg shrink-0" data-icon="tune">tune</span>
          <span className="truncate">RAG Architecture</span>
        </h2>
        <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
          Comparing document parsing and dense semantic vector retrieval.
        </p>
      </div>

      {/* Tab Selectors with Systemic Active State Theme Tokens */}
      <div className="p-3 bg-slate-950/80 border-b border-slate-800/80 shrink-0">
        <div className="grid grid-cols-2 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-semibold gap-1">
          <button
            onClick={() => setActiveTab('chunking')}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 text-[11px] xl:text-xs cursor-pointer truncate px-2 ${
              activeTab === 'chunking' ? 'accent-tab-active text-indigo-200 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="View document chunking strategies"
          >
            <span className="material-symbols-outlined text-[16px] shrink-0 text-cyan-400" data-icon="view_agenda">view_agenda</span>
            <span className="truncate">Chunking</span>
          </button>
          <button
            onClick={() => setActiveTab('retrieval')}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 text-[11px] xl:text-xs cursor-pointer truncate px-2 ${
              activeTab === 'retrieval' ? 'accent-tab-active text-indigo-200 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="View semantic retrieval ranking algorithms"
          >
            <span className="material-symbols-outlined text-[16px] shrink-0 text-indigo-400" data-icon="troubleshooting">troubleshooting</span>
            <span className="truncate">Retrieval</span>
          </button>
        </div>
      </div>

      {/* Scrollable Methodology Details */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-3">
        {activeTab === 'chunking' ? (
          <div className="space-y-3">
            <div className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-indigo-400 shrink-0" data-icon="segment">segment</span>
                <span>Recursive Splitting</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed font-normal">
                Hierarchical splitting on paragraphs (`\n\n`), lines, and words. Preserves natural prose boundaries.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-slate-950/90 px-2.5 py-1.5 rounded-lg text-slate-400 flex justify-between items-center border border-slate-800/80">
                <span>Size: <strong className="text-indigo-300">500c</strong></span>
                <span>Overlap: <strong className="text-indigo-300">100c</strong></span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-indigo-400 shrink-0" data-icon="text_fields">text_fields</span>
                <span>Character Window</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed font-normal">
                Strict fixed-length breaks. Can divide compound terminology or numbers midway through semantic expressions.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-slate-950/90 px-2.5 py-1.5 rounded-lg text-slate-400 flex justify-between items-center border border-slate-800/80">
                <span>Size: <strong className="text-indigo-300">500c</strong></span>
                <span>Overlap: <strong className="text-indigo-300">50c</strong></span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-indigo-400 shrink-0" data-icon="toll">toll</span>
                <span>Token Units</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed font-normal">
                Matches LLM vocabulary encoders (Tiktoken). Ideal for dense technical specifications and structured lists.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-slate-950/90 px-2.5 py-1.5 rounded-lg text-slate-400 flex justify-between items-center border border-slate-800/80">
                <span>Size: <strong className="text-indigo-300">128t</strong></span>
                <span>Overlap: <strong className="text-indigo-300">24t</strong></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-cyan-400 shrink-0" data-icon="search">search</span>
                <span>Cosine Similarity</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed font-normal">
                Direct vector distance cluster ranking ($k=4$). Precise for targeted queries, but prone to fetching repetitive paragraphs.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-slate-950/90 px-2.5 py-1.5 rounded-lg text-indigo-300 font-bold border border-slate-800/80 flex items-center justify-between">
                <span>Metric: Dense Cosine</span>
                <span className="text-slate-400 font-normal">$k=4$</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-indigo-400 shrink-0" data-icon="filter_list">filter_list</span>
                <span>MMR Ranking</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed font-normal">
                Maximal Marginal Relevance balances similarity against document variety, reducing duplicates and surfacing exceptions.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-slate-950/90 px-2.5 py-1.5 rounded-lg text-indigo-300 font-bold border border-slate-800/80 flex items-center justify-between">
                <span>Algorithm: MMR</span>
                <span className="text-slate-400 font-normal">$\lambda=0.5$</span>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Footer Specification Badge */}
      <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/60 text-[11px] shrink-0">
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 text-slate-300 flex items-center gap-2.5 shadow-2xs">
          <span className="material-symbols-outlined text-indigo-400 text-lg shrink-0" data-icon="memory">memory</span>
          <div className="truncate">
            <span className="font-bold text-slate-200 block truncate text-xs">384-Dim Vector Space</span>
            <span className="text-[10px] font-mono text-slate-400 truncate block mt-0.5">all-MiniLM-L6-v2</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
