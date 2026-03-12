"use client"
import { useState } from "react";

export default function Home() {

  const [situation, setSituation] = useState("");
  const [target, setTarget] = useState("Boss");
  const [excuse, setExcuse] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generate() {
    if (!situation.trim()) return;

    setLoading(true);
    setCopied(false);
    setExcuse("");

    try {
      const res = await fetch("/api/excuse", {
        method: "POST",
        body: JSON.stringify({ situation, target })
      });

      const data = await res.json();

      if (!res.ok) {
        setExcuse("Error: " + (data.error || "Failed to cook up an excuse."));
        setScore("?");
        setReaction("Yikes (Error)");
        return;
      }

      setExcuse(data.excuse);
      setScore(data.score);
    } catch (err) {
      console.error(err);
      setExcuse("Error: Network issue or unexpected error.");
      setScore("?");
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(excuse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 sm:p-12 font-sans selection:bg-fuchsia-500/30">

      {/* Background glowing effects */}
      <div className="absolute top-0 w-full h-full overflow-hidden -z-10 flex justify-center items-center pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-xl w-full bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-2 tracking-tight">
          <span className="bg-gradient-to-br from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            Excuse Generator
          </span>
          <span className="ml-3 animate-bounce inline-block">💀</span>
        </h1>
        <p className="text-zinc-400 text-center mb-8 font-medium">Bail out of anything with Elite Gen-Z AI Vibes ✨</p>

        <div className="space-y-5">
          {/* Situation input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 ml-1">What's the tea? (situation)</label>
            <textarea
              placeholder="e.g., I'm late to the meeting cause my cat slept on my keyboard..."
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all resize-none h-28 h-auto"
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
            />
          </div>

          {/* Target Selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 ml-1">Who is this for?</label>
            <div className="relative">
              <select
                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all font-medium"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              >
                <option value="Boss">Boss / Manager 💼</option>
                <option value="Teacher">Teacher / Prof 📚</option>
                <option value="Friend">Bestie / Friend 👯</option>
                <option value="Parents">Parents 🏠</option>
                <option value="Partner">Partner ❤️</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                ▼
              </div>
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading || !situation.trim()}
            className="w-full mt-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-400 hover:via-purple-400 hover:to-pink-400 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-fuchsia-500/25 transition-all transform hover:-translate-y-1 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center gap-2"
          >
            {loading ? "Cooking up excuse..." : "Generate Excuse 🚀"}
          </button>
        </div>

        {/* Result Area */}
        {excuse && (
          <div className="mt-8 pt-8 border-t border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Your Excuse:
              </h2>
              <button
                onClick={handleCopy}
                className="text-xs font-semibold px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10 flex items-center gap-1.5"
              >
                {copied ? (
                  <>✓ Copied!</>
                ) : (
                  <>📋 Copy for {target.split(" ")[0]}</>
                )}
              </button>
            </div>

            <div className="bg-black/30 w-full p-5 rounded-2xl border border-white/5 relative group">
              <p className="text-zinc-200 leading-relaxed font-medium font-sans">
                "{excuse}"
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                <p className="text-xs text-zinc-400 uppercase font-bold tracking-wider mb-1">Believability</p>
                <div className="text-2xl font-black text-fuchsia-400">{score}<span className="text-sm text-zinc-500">/10</span></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mt-12 text-xs text-zinc-600 font-medium">No cap, this AI is cracked fr fr 🧢</p>
    </div>
  );
}