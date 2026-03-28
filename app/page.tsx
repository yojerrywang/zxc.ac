"use client";

import { useState, useCallback } from "react";
import PresetBar from "@/components/PresetBar";
import ToolGrid from "@/components/ToolGrid";
import ScriptOutput from "@/components/ScriptOutput";
import type { Preset } from "@/lib/types";

const SELECTIONS_KEY = "zxcac-selections";
const EXTRAS_KEY = "zxcac-extras";

function loadSelections(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(SELECTIONS_KEY) || "[]");
  } catch {
    return [];
  }
}

function loadExtras(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(EXTRAS_KEY) || "";
}

export default function Home() {
  const [selections, setSelections] = useState<Set<string>>(
    () => new Set(loadSelections())
  );
  const [extras, setExtras] = useState(() => loadExtras());
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [script, setScript] = useState<string | null>(null);
  const [summary, setSummary] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveSelections = useCallback((s: Set<string>) => {
    localStorage.setItem(SELECTIONS_KEY, JSON.stringify([...s]));
  }, []);

  function handleToggle(id: string) {
    setSelections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveSelections(next);
      setActivePreset(null);
      return next;
    });
  }

  function handlePreset(preset: Preset, toolIds: string[]) {
    const next = new Set(toolIds);
    setSelections(next);
    saveSelections(next);
    setActivePreset(preset);
  }

  function handleClear() {
    setSelections(new Set());
    saveSelections(new Set());
    setActivePreset(null);
    setScript(null);
    setSummary([]);
  }

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selections: [...selections], extras }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }
      setScript(data.script);
      setSummary(data.summary);
      localStorage.setItem(EXTRAS_KEY, extras);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setGenerating(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-neutral-100">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-mono font-bold mb-1 text-neutral-300">
          zxc.ac
        </h1>
        <p className="text-sm font-mono text-neutral-600 mb-8">
          machine auto-configure — pick your stack, get a script
        </p>

        {/* Presets */}
        <section className="mb-8">
          <h2 className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-3">
            Presets
          </h2>
          <PresetBar activePreset={activePreset} onSelect={handlePreset} />
        </section>

        {/* Tool Grid */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Tools ({selections.size} selected)
            </h2>
            {selections.size > 0 && (
              <button
                onClick={handleClear}
                className="text-xs font-mono text-neutral-600 hover:text-red-400 transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
          <ToolGrid selections={selections} onToggle={handleToggle} />
        </section>

        {/* Extras */}
        <section className="mb-8">
          <h2 className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-3">
            Extra Commands (optional)
          </h2>
          <textarea
            value={extras}
            onChange={(e) => setExtras(e.target.value)}
            placeholder="Add any extra shell commands, one per line..."
            className="w-full h-24 p-3 rounded border border-neutral-800 bg-neutral-950 text-sm font-mono text-neutral-300 placeholder-neutral-700 resize-y focus:outline-none focus:border-neutral-600"
          />
        </section>

        {/* Generate */}
        <section className="mb-8">
          <button
            onClick={handleGenerate}
            disabled={selections.size === 0 || generating}
            className="px-6 py-3 font-mono text-sm font-bold rounded border border-green-700 bg-green-950/30 text-green-300 hover:bg-green-900/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            {generating ? "Generating..." : `Generate Script (${selections.size} tools)`}
          </button>
        </section>

        {/* Error */}
        {error && (
          <div className="mb-8 text-sm font-mono text-red-400 border border-red-900/50 rounded p-4 bg-red-950/20">
            {error}
          </div>
        )}

        {/* Output */}
        {script && <ScriptOutput script={script} summary={summary} />}
      </div>
    </main>
  );
}
