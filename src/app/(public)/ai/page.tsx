"use client";

import AiRenderer from "@/src/modules/ai/presentation/components/AiRenderer";
import { useState } from "react";

export default function AiPage() {
  const [prompt, setPrompt] = useState("");
  const [blocks, setBlocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);

    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    setBlocks(data.blocks);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-10 space-y-6">
      <h1 className="text-3xl font-bold">AI Playground</h1>

      <div className="flex gap-4">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="Enter prompt..."
        />

        <button
          onClick={generate}
          className="bg-black text-white px-6 py-2 rounded"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <AiRenderer blocks={blocks} />
    </div>
  );
}