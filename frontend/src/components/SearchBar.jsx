import React, { useState } from 'react';

const SAMPLE_PROMPTS = [
  "When are office hours?",
  "How do refunds work?",
  "What is the primary currency for international students?",
  "What is the core mission statement of AI Season?"
];

export default function SearchBar({ activeQuery, onSearch, isLoading }) {
  const [inputVal, setInputVal] = useState(activeQuery || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim() && !isLoading) {
      onSearch(inputVal.trim());
    }
  };

  const handleChipClick = (prompt) => {
    setInputVal(prompt);
    onSearch(prompt);
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-2 sm:px-4">
      <form onSubmit={handleSubmit} className="relative group w-full">
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 group-focus-within:border-violet-400 shadow-lg shadow-slate-200/50 transition-all duration-300 overflow-hidden p-2 sm:pl-12 sm:pr-2.5 sm:py-1.5 gap-2 sm:gap-0 w-full">
          <div className="relative flex items-center w-full">
            <span className="material-symbols-outlined absolute left-3.5 sm:left-[-32px] text-slate-400 group-focus-within:text-violet-600 transition-colors text-xl pointer-events-none" data-icon="search">
              search
            </span>
            
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={isLoading}
              placeholder="Ask a target question to compare 6-Way RAG matrix outputs..."
              className="w-full bg-transparent text-slate-900 text-sm md:text-base py-2 pl-11 sm:pl-0 sm:py-2.5 pr-2 focus:outline-none placeholder-slate-400 font-normal"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="w-full sm:w-auto px-5 py-2.5 sm:py-2 accent-btn-primary text-white font-bold rounded-xl text-sm flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed sm:shrink-0 cursor-pointer shadow-sm transition-all"
          >
            {isLoading ? (
              <>
                <span className="material-symbols-outlined text-[18px] animate-spin" data-icon="sync">sync</span>
                <span>Benchmarking...</span>
              </>
            ) : (
              <>
                <span>Compare</span>
                <span className="material-symbols-outlined text-[18px]" data-icon="send">send</span>
              </>
            )}
          </button>
        </div>
      </form>
      
      {/* Aligned Sample Prompt Chips with Systemic Theme Highlights & Mobile Scroll Container */}
      <div className="flex overflow-x-auto no-scrollbar items-center gap-2 mt-3.5 px-1 py-1 text-xs sm:flex-wrap w-full">
        <span className="text-slate-500 font-semibold text-[11px] uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
          <span className="material-symbols-outlined text-[14px] text-violet-600" data-icon="tips_and_updates">tips_and_updates</span>
          Examples:
        </span>
        {SAMPLE_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(prompt)}
            disabled={isLoading}
            className={`px-3 py-1.5 sm:py-1 rounded-full border text-xs sm:text-[12px] transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeQuery === prompt
                ? "accent-tab-active text-violet-900 font-bold shadow-sm"
                : "bg-white/70 backdrop-blur-sm border-white/80 text-slate-600 hover:text-slate-900 hover:border-violet-300 hover:bg-white/90 shadow-2xs"
            }`}
          >
            "{prompt}"
          </button>
        ))}
      </div>
    </section>
  );
}
