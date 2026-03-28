"use client";

import { catalog, categories } from "@/lib/catalog";
import type { Category } from "@/lib/types";

interface Props {
  selections: Set<string>;
  onToggle: (id: string) => void;
}

export default function ToolGrid({ selections, onToggle }: Props) {
  return (
    <div className="space-y-8">
      {categories.map((cat) => {
        const tools = catalog.filter((t) => t.category === (cat.id as Category));
        if (tools.length === 0) return null;

        const selectedCount = tools.filter((t) => selections.has(t.id)).length;

        return (
          <div key={cat.id}>
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-sm font-mono font-bold text-neutral-400 uppercase tracking-wider">
                {cat.label}
              </h3>
              {selectedCount > 0 && (
                <span className="text-xs font-mono text-green-500">
                  {selectedCount}/{tools.length}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {tools.map((tool) => {
                const selected = selections.has(tool.id);
                return (
                  <button
                    key={tool.id}
                    onClick={() => onToggle(tool.id)}
                    className={`text-left p-3 rounded border transition-all ${
                      selected
                        ? "border-green-700 bg-green-950/30 text-green-300"
                        : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600 hover:text-neutral-200"
                    }`}
                  >
                    <div className="text-sm font-mono font-medium truncate">
                      {tool.name}
                    </div>
                    <div className="text-xs text-neutral-600 mt-1 truncate">
                      {tool.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
