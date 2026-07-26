import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { PanelLeft } from 'lucide-react';
import StrategyLegend from './components/StrategyLegend';
import MatrixGrid from './components/MatrixGrid';

// Define target API URL (supports Vite dev server proxy or Vercel environment mapping)
const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://ai-season-rag-backend.onrender.com";
const cleanBaseUrl = rawBaseUrl.replace(/[\[\]]/g, "").trim().replace(/\/+$/, "");
const API_URL = `${cleanBaseUrl}/api/chat`;

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
  const [activeQuery, setActiveQuery] = useState("When are office hours?");
  const [matrixResults, setMatrixResults] = useState(null);
  const [executionMode, setExecutionMode] = useState("");
  const [totalLatencyMs, setTotalLatencyMs] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMatrixResults = useCallback(async (question) => {
    if (!question || !question.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setActiveQuery(question);

    try {
      // Execute POST request to FastAPI backend
      const response = await axios.post(API_URL, {
        question: question.trim()
      }, {
        timeout: 60000,
        headers: { "Content-Type": "application/json" }
      });

      if (response.data && response.data.matrix) {
        setMatrixResults(response.data.matrix);
        setExecutionMode(response.data.execution_mode || "mock_inference");
        setTotalLatencyMs(response.data.total_latency_ms || 0);
      } else {
        throw new Error("Invalid response schema returned from RAG backend server.");
      }
    } catch (err) {
      console.error("[RAG Evaluation Error]", err);
      let errMsg = err.message || "Failed to communicate with RAG Server.";
      if (err.response && err.response.data && err.response.data.detail) {
        errMsg = typeof err.response.data.detail === "string" ? err.response.data.detail : JSON.stringify(err.response.data.detail);
      }
      
      // Fallback simulated evaluation for offline local dev / instant preview if server uncontactable
      if (!matrixResults || errMsg.includes("Network Error") || errMsg.includes("404") || errMsg.includes("Failed to fetch") || errMsg.includes("500")) {
        console.warn("[Offline Preview Mode] Generating fallback local RAG matrix evaluation cards.");
        const simulatedMatrix = generateOfflineFallback(question.trim());
        setMatrixResults(simulatedMatrix);
        setExecutionMode("mock_inference");
        setTotalLatencyMs(382);
        setError("Note: Backend server unreachable. Displaying internal offline RAG matrix benchmark simulation.");
      } else {
        setError(errMsg);
      }
    } finally {
      setIsLoading(false);
    }
  }, [matrixResults]);

  // Execute default query assessment on initial load
  useEffect(() => {
    fetchMatrixResults("When are office hours?");
  }, []);

  return (
    <div className="flex flex-col min-h-screen h-screen w-full bg-gradient-to-br from-slate-100 via-purple-50 to-blue-50 text-slate-800 overflow-hidden">
      
      {/* Sticky Top Navigation Bar with Systemic Accent Branding */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-white/80 h-16 px-5 md:px-8 w-full flex items-center justify-between shrink-0 shadow-lg shadow-slate-200/50 select-none">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="border-none bg-transparent shadow-none outline-none appearance-none focus:ring-0 text-slate-700 hover:bg-slate-200/50 rounded-lg p-2 transition-colors cursor-pointer flex items-center justify-center shrink-0"
            title="Toggle Sidebar Panel"
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-5 h-5 text-slate-700" />
          </button>
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl accent-gradient-bg flex items-center justify-center text-white font-black accent-glow-ring shrink-0">
              <span className="material-symbols-outlined text-[24px]" data-icon="hub">hub</span>
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 block leading-none">
                AI Season <span className="accent-text-gradient font-black">Knowledge Assistant</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-slate-200 text-xs text-slate-700 shadow-sm shadow-slate-200/50">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="font-mono text-[11px] font-bold tracking-tight text-slate-800">Llama-3.1-8B-Instant</span>
          </div>
          <button title="System Notifications" className="p-2 text-slate-500 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors relative cursor-pointer">
            <span className="material-symbols-outlined text-[22px]" data-icon="notifications">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full"></span>
          </button>
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-200 flex items-center justify-center text-violet-600 shadow-sm cursor-pointer hover:bg-violet-500/20 transition-all shrink-0">
            <span className="material-symbols-outlined text-[20px]" data-icon="account_circle">account_circle</span>
          </div>
        </div>
      </header>

      {/* Main Content Layout with Left Reference Sidebar */}
      <div className="flex-1 flex overflow-hidden w-full relative">
        <StrategyLegend isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        
        <MatrixGrid 
          matrixResults={matrixResults}
          isLoading={isLoading}
          activeQuery={activeQuery}
          onSearch={(query) => fetchMatrixResults(query)}
          executionMode={executionMode}
          totalLatencyMs={totalLatencyMs}
          error={error}
        />
      </div>
    </div>
  );
}

// Helper generating realistic offline preview output leading directly with facts without boilerplate
function generateOfflineFallback(query) {
  const qLower = query.toLowerCase();
  
  const getDirectFact = (defaultFact) => {
    if (qLower.includes("office") || qLower.includes("hour")) return defaultFact;
    if (qLower.includes("refund") || qLower.includes("currency") || qLower.includes("pkr")) {
      return "The primary currency for international students is Pakistani Rupees (PKR), matching domestic student rates without currency upcharges. Full credit refunds are permitted if requested within 14 days of cohort initiation.";
    }
    if (qLower.includes("mission") || qLower.includes("goal")) {
      return "The core mission statement of AI Season is making production-grade AI Agents education globally affordable with Pakistan-focused pricing.";
    }
    return `Direct factual synthesis for query "${query}" extracted from highest-ranked document excerpts without introductory preambles.`;
  };

  return [
    {
      card_id: "offline_1",
      strategy: "recursive",
      method: "similarity",
      label_strategy: "Recursive: Hierarchical",
      label_method: "Similarity Search",
      answer: getDirectFact("Office hours are held every Tuesday and Thursday at 10:00 AM PST. Meeting links and problem set agendas are accessible in the student portal under the Resources tab."),
      insight: "Hierarchical recursive splits preserved natural paragraph grammar; cosine similarity captured direct keywords but retrieved redundant opening sentences.",
      retrieved_chunks: [{ index: 1, quote: "...scheduling for Q4 office hours will remain at 10am PST on Tue/Thu... students should utilize portal links...", score: 0.94 }],
      latency_ms: 58,
      chunk_count: 3
    },
    {
      card_id: "offline_2",
      strategy: "recursive",
      method: "mmr",
      label_strategy: "Recursive: Hierarchical",
      label_method: "MMR Ranking",
      answer: getDirectFact("Standard office hours occur Tuesdays and Thursdays at 10 AM PST. Note that special holiday adjustments and supplemental Urdu language support sessions are announced weekly in Discord."),
      insight: "MMR eliminated repetitive schedule descriptions and increased topic diversity to extract edge-case holiday exceptions and community support channels.",
      retrieved_chunks: [
        { index: 1, quote: "...standard hours are Tue/Thu 10am...", score: 0.95 },
        { index: 2, quote: "...holiday adjustments and alternate Discord links for emergency support...", score: 0.82 }
      ],
      latency_ms: 84,
      chunk_count: 3
    },
    {
      card_id: "offline_3",
      strategy: "character",
      method: "similarity",
      label_strategy: "Character: Fixed Window",
      label_method: "Similarity Search",
      answer: getDirectFact("Office hours start at 10:00 AM PST on Tuesdays and Thursdays. Please consult your local administrator for login credentials if the portal link fails."),
      insight: "Fixed-length character breaks truncated semantic boundaries midway through compound sentences, leading to slightly narrower conversational context.",
      retrieved_chunks: [{ index: 1, quote: "...fice hours 10:00 AM PST... [CHUNK CUT] ...admin for login cred...", score: 0.89 }],
      latency_ms: 48,
      chunk_count: 3
    },
    {
      card_id: "offline_4",
      strategy: "character",
      method: "mmr",
      label_strategy: "Character: Fixed Window",
      label_method: "MMR Ranking",
      answer: getDirectFact("Office hours are scheduled for 10 AM PST twice weekly. Additionally, enrollment policies grant a full credit refund window if requested within 14 days of cohort initiation."),
      insight: "High diversity weighting in MMR offset the context fragmentation caused by rigid character windows by pulling related policy exemptions.",
      retrieved_chunks: [
        { index: 1, quote: "...session at 10 AM PST...", score: 0.91 },
        { index: 2, quote: "...policy: 14-day full refund window...", score: 0.76 }
      ],
      latency_ms: 72,
      chunk_count: 3
    },
    {
      card_id: "offline_5",
      strategy: "token",
      method: "similarity",
      label_strategy: "Token: Semantic Units",
      label_method: "Similarity Search",
      answer: getDirectFact("Office hours are Tuesday and Thursday from 10:00 to 11:30 AM PST. These open-format Q&A technical sessions are hosted live online in English by the founder."),
      insight: "Token chunking aligns directly with Llama-3 tokenization rules, preserving complete technical propositions and timing schedules without overlap clutter.",
      retrieved_chunks: [{ index: 1, quote: "Schedule: Tuesday & Thursday, 10:00 AM - 11:30 AM PST. Format: Q&A technical support hosted by founder.", score: 0.97 }],
      latency_ms: 52,
      chunk_count: 3
    },
    {
      card_id: "offline_6",
      strategy: "token",
      method: "mmr",
      label_strategy: "Token: Semantic Units",
      label_method: "MMR Ranking",
      answer: getDirectFact("Regular office hours run Tue/Thu at 10 AM PST. Advanced mentorship tracks also feature dedicated architecture review workshops every Friday at 2:00 PM PST via Zoom."),
      insight: "Best overall benchmark performance: Tiktoken boundaries maintained pristine factual precision while MMR variance surfaced advanced mentorship track details.",
      retrieved_chunks: [
        { index: 1, quote: "Tue/Thu 10 AM schedule for standard Q&A...", score: 0.96 },
        { index: 2, quote: "Mentorship Track: Friday 2 PM via Zoom for advanced architecture review.", score: 0.85 }
      ],
      latency_ms: 68,
      chunk_count: 3
    }
  ];
}
