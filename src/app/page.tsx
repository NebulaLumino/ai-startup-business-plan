"use client";

import { useState } from "react";

const INDUSTRIES = ["SaaS / B2B", "E-commerce / DTC", "Fintech", "Healthtech", "EdTech", "AI / ML", "Marketplace", "Consumer App", "Developer Tools", "Other"];
const STAGES = ["Idea stage", "Pre-seed", "Seed", "Series A+"];

export default function Home() {
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [stage, setStage] = useState(STAGES[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!idea.trim()) { setError("Please enter your startup idea."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, industry, stage }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
      if (trimmed.startsWith("# ")) return <h1 key={i} className="text-2xl font-extrabold text-white mt-8 mb-4">{trimmed.replace("# ","")}</h1>;
      if (trimmed.startsWith("**") && trimmed.endsWith("**")) return <p key={i} className="text-indigo-300 font-semibold text-sm mt-4 mb-1">{trimmed.replace(/\*\*/g,"")}</p>;
      if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
      if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
      if (trimmed === "") return <div key={i} className="h-2" />;
      return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📈</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Startup Business Plan Generator</h1>
            <p className="text-xs text-slate-400">From idea to full plan · DeepSeek AI</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-extrabold text-white">Build Your Business Plan 📈</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">Enter your startup idea and get a complete business plan — market analysis, financials, GTM, and more.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-white font-semibold text-sm block mb-2">💡 Startup Idea *</label>
            <textarea value={idea} onChange={(e) => setIdea(e.target.value)} rows={4}
              placeholder="e.g. An AI-powered tool that helps small businesses automate their accounting workflows..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏭 Industry</label>
              <select value={industry} onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🚀 Stage</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button onClick={generate} disabled={loading || !idea.trim()}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating your business plan...</> : <><span>📈</span> Generate Business Plan</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-indigo-500/10 border-b border-indigo-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📋</span>
                <p className="text-indigo-300 font-bold text-sm">Your Business Plan</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy
              </button>
            </div>
            <div className="px-6 py-5 space-y-1">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Startup Business Plan Generator · {new Date().getFullYear()} · DeepSeek</p>
      </div>
    </main>
  );
}
