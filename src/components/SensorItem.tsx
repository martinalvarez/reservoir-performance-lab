// src/components/SensorItem.tsx
import { useState } from "react";

export default function SensorItem({ label }: { label: string }) {
  // Este estado interno es el que causará el problema
  const [note, setNote] = useState("");

  return (
    <div className="flex flex-col p-4 bg-slate-800 border border-slate-700 rounded-lg gap-2">
      <div className="flex justify-between items-center">
        <span className="text-blue-400 font-bold">{label}</span>
        <span className="text-[10px] text-slate-500 font-mono italic underline">
          Stateful Component
        </span>
      </div>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Escribe una observación..."
        className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-sm text-slate-300 focus:border-blue-500 outline-none"
      />
    </div>
  );
}
