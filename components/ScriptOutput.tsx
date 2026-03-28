"use client";

import { useState } from "react";

interface Props {
  script: string;
  summary: string[];
}

export default function ScriptOutput({ script, summary }: Props) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(script).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-mono font-bold text-neutral-400 uppercase tracking-wider">
          Install Script
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1 text-xs font-mono border border-neutral-700 rounded text-neutral-400 hover:text-neutral-200 hover:border-neutral-500 transition-all"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(script)}`}
            download="zxc-setup.sh"
            className="px-3 py-1 text-xs font-mono border border-neutral-700 rounded text-neutral-400 hover:text-neutral-200 hover:border-neutral-500 transition-all"
          >
            Download .sh
          </a>
        </div>
      </div>

      {summary.length > 0 && (
        <div className="text-xs font-mono text-neutral-500 space-y-1">
          {summary.map((s, i) => (
            <div key={i}>{s}</div>
          ))}
        </div>
      )}

      <div className="relative">
        <pre className="p-4 rounded border border-neutral-800 bg-neutral-950 text-xs font-mono text-green-400 overflow-x-auto max-h-96 overflow-y-auto whitespace-pre">
          {script}
        </pre>
      </div>

      <div className="p-3 rounded border border-neutral-800 bg-neutral-950">
        <p className="text-xs font-mono text-neutral-500">
          Run it:{" "}
          <code className="text-green-500">
            curl -fsSL zxc.ac/your-profile | bash
          </code>
        </p>
      </div>
    </div>
  );
}
