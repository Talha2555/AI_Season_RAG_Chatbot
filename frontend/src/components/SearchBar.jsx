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
    <section className="w-full max-w-3xl mx-auto px-2">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 group-focus-within:border-violet-400 shadow-lg shadow-slate-200/50 transition-all duration-300 overflow-hidden pl-12 pr-2.5 py-1.5">
          <span className="material-symbols-outlined absolute left-4 text-slate-400 group-focus-within:text-violet-600 transition-colors text-xl" data-icon="search">
            search
          </span>
          
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isLoading}
            placeholder="Ask a target question to compare 6-Way RAG matrix outputs..."
            className="w-full bg-transparent text-slate-900 text-sm md:text-base py-2.5 pr-2 focus:outline-none placeholder-slate-400 font-normal"
          />

          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="px-5 py-2 accent-btn-primary text-white font-bold rounded-xl text-xs md:text-sm flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 cursor-pointer"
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
      
      {/* Aligned Sample Prompt Chips with Systemic Theme Highlights */}
      <div className="flex flex-wrap items-center gap-2 mt-3.5 px-1 text-xs">
        <span className="text-slate-500 font-semibold text-[11px] uppercase tracking-wider flex items-center gap-1 mr-1">
          <span className="material-symbols-outlined text-[14px] text-violet-600" data-icon="tips_and_updates">tips_and_updates</span>
          Examples:
        </span>
        {SAMPLE_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(prompt)}
            disabled={isLoading}
            className={`px-3 py-1 rounded-full border text-[12px] transition-all cursor-pointer truncate max-w-[240px] md:max-w-none ${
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
