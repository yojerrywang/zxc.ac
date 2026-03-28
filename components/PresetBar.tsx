"use client";

import { presets } from "@/lib/catalog";
import type { Preset } from "@/lib/types";

const presetMeta: { id: Preset; label: string; description: string }[] = [
  { id: "minimal", label: "Minimal", description: "Just the essentials" },
  { id: "webdev", label: "Web Dev", description: "Frontend + backend basics" },
  { id: "fullstack", label: "Full Stack", description: "Everything and the kitchen sink" },
  { id: "datascience", label: "Data Science", description: "Python, notebooks, DBs" },
  { id: "design", label: "Design", description: "Browsers, media tools, fonts" },
];

interface Props {
  activePreset: Preset | null;
  onSelect: (preset: Preset, toolIds: string[]) => void;
}

export default function PresetBar({ activePreset, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {presetMeta.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id, presets[p.id])}
          className={`px-4 py-2 rounded border font-mono text-sm transition-all ${
            activePreset === p.id
              ? "border-green-700 bg-green-950/30 text-green-300"
              : "border-neutral-800 bg-neutral-950 text-neutral-500 hover:border-neutral-600 hover:text-neutral-300"
          }`}
        >
          <span className="font-medium">{p.label}</span>
          <span className="text-xs text-neutral-600 ml-2 hidden sm:inline">
            {p.description}
          </span>
        </button>
      ))}
    </div>
  );
}
