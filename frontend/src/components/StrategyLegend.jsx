import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function StrategyLegend({ isOpen = true, onClose }) {
  const [activeTab, setActiveTab] = useState('chunking');

  return (
    <>
      {/* Semi-transparent mobile backdrop overlay when open */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          aria-label="Close sidebar overlay"
        />
      )}

      {/* Slide-over drawer on mobile (< lg) and cleanly integrated sidebar on desktop (>= lg) */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/95 backdrop-blur-xl border-r border-slate-200 shadow-2xl transition-all duration-300 flex flex-col overflow-hidden select-none lg:static lg:inset-auto lg:z-30 lg:h-[calc(100vh-4rem)] lg:bg-white/60 lg:backdrop-blur-md lg:shadow-lg lg:shadow-slate-200/50 lg:border-white/80 lg:shrink-0 ${
          isOpen
            ? "translate-x-0 lg:w-72 xl:w-80 lg:opacity-100"
            : "-translate-x-full lg:translate-x-0 lg:w-0 lg:opacity-0 lg:border-none lg:overflow-hidden"
        }`}
      >
        <div className="w-72 xl:w-80 flex flex-col h-full overflow-hidden shrink-0">
          <div className="p-4 border-b border-slate-200/80 bg-white/40 shrink-0 flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xs xl:text-sm font-extrabold text-slate-900 flex items-center gap-2 tracking-wider uppercase">
                <span className="material-symbols-outlined text-violet-600 text-lg shrink-0" data-icon="tune">tune</span>
                <span className="truncate">RAG Architecture</span>
              </h2>
              <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                Comparing document parsing and dense semantic vector retrieval.
              </p>
            </div>
            <button 
              onClick={onClose} 
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg lg:hidden transition-colors shrink-0 cursor-pointer"
              title="Close sidebar"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

      {/* Tab Selectors with Systemic Active State Theme Tokens */}
      <div className="p-3 bg-white/50 border-b border-slate-200/80 shrink-0">
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/80 text-xs font-semibold gap-1">
          <button
            onClick={() => setActiveTab('chunking')}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 text-[11px] xl:text-xs cursor-pointer truncate px-2 ${
              activeTab === 'chunking' ? 'accent-tab-active text-violet-900 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
            title="View document chunking strategies"
          >
            <span className="material-symbols-outlined text-[16px] shrink-0 text-sky-600" data-icon="view_agenda">view_agenda</span>
            <span className="truncate">Chunking</span>
          </button>
          <button
            onClick={() => setActiveTab('retrieval')}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 text-[11px] xl:text-xs cursor-pointer truncate px-2 ${
              activeTab === 'retrieval' ? 'accent-tab-active text-violet-900 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
            title="View semantic retrieval ranking algorithms"
          >
            <span className="material-symbols-outlined text-[16px] shrink-0 text-violet-600" data-icon="troubleshooting">troubleshooting</span>
            <span className="truncate">Retrieval</span>
          </button>
        </div>
      </div>

      {/* Scrollable Methodology Details */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-3">
        {activeTab === 'chunking' ? (
          <div className="space-y-3">
            <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-200 text-slate-800 hover:border-sky-300 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-sky-600 shrink-0" data-icon="segment">segment</span>
                <span>Recursive Splitting</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
                Hierarchical splitting on paragraphs (`\n\n`), lines, and words. Preserves natural prose boundaries.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-white/90 px-2.5 py-1.5 rounded-lg text-slate-500 flex justify-between items-center border border-sky-200">
                <span>Size: <strong className="text-violet-700">500c</strong></span>
                <span>Overlap: <strong className="text-violet-700">100c</strong></span>
              </div>
            </div>

            <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-200 text-slate-800 hover:border-sky-300 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-sky-600 shrink-0" data-icon="text_fields">text_fields</span>
                <span>Character Window</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
                Strict fixed-length breaks. Can divide compound terminology or numbers midway through semantic expressions.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-white/90 px-2.5 py-1.5 rounded-lg text-slate-500 flex justify-between items-center border border-sky-200">
                <span>Size: <strong className="text-violet-700">500c</strong></span>
                <span>Overlap: <strong className="text-violet-700">50c</strong></span>
              </div>
            </div>

            <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-200 text-slate-800 hover:border-sky-300 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-sky-600 shrink-0" data-icon="toll">toll</span>
                <span>Token Units</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
                Matches LLM vocabulary encoders (Tiktoken). Ideal for dense technical specifications and structured lists.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-white/90 px-2.5 py-1.5 rounded-lg text-slate-500 flex justify-between items-center border border-sky-200">
                <span>Size: <strong className="text-violet-700">128t</strong></span>
                <span>Overlap: <strong className="text-violet-700">24t</strong></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3.5 bg-purple-50 rounded-xl border border-purple-200 text-slate-800 hover:border-purple-300 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-violet-600 shrink-0" data-icon="search">search</span>
                <span>Cosine Similarity</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
                Direct vector distance cluster ranking ($k=4$). Precise for targeted queries, but prone to fetching repetitive paragraphs.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-white/90 px-2.5 py-1.5 rounded-lg text-violet-700 font-bold border border-purple-200 flex items-center justify-between">
                <span>Metric: Dense Cosine</span>
                <span className="text-slate-500 font-normal">$k=4$</span>
              </div>
            </div>

            <div className="p-3.5 bg-purple-50 rounded-xl border border-purple-200 text-slate-800 hover:border-purple-300 transition-all shadow-2xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-1.5">
                <span className="material-symbols-outlined text-[16px] text-violet-600 shrink-0" data-icon="filter_list">filter_list</span>
                <span>MMR Ranking</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed font-normal">
                Maximal Marginal Relevance balances similarity against document variety, reducing duplicates and surfacing exceptions.
              </p>
              <div className="mt-2.5 text-[10px] font-mono bg-white/90 px-2.5 py-1.5 rounded-lg text-violet-700 font-bold border border-purple-200 flex items-center justify-between">
                <span>Algorithm: MMR</span>
                <span className="text-slate-500 font-normal">$\lambda=0.5$</span>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Footer Specification Badge */}
      <div className="p-3.5 border-t border-slate-200/80 bg-white/50 text-[11px] shrink-0">
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border border-violet-200/80 text-slate-800 flex items-center gap-2.5 shadow-2xs">
          <span className="material-symbols-outlined text-violet-600 text-lg shrink-0" data-icon="memory">memory</span>
          <div className="truncate">
            <span className="font-bold text-slate-900 block truncate text-xs">384-Dim Vector Space</span>
            <span className="text-[10px] font-mono text-slate-500 truncate block mt-0.5">all-MiniLM-L6-v2</span>
          </div>
        </div>
      </div>
    </div>
  </aside>
  </>
  );
}
