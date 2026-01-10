import { useState } from "react";
import Child1 from "../components/Child1";
import Child2 from "../components/Child2";

export default function Father() {
  const [count, setCount] = useState(0);

  console.log("Father rendered");

  return (
    <div className="p-8 border border-slate-700 rounded-xl bg-slate-800/40">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-white">Father Component</h2>
          <p className="text-slate-400 font-mono">
            State: <span className="text-blue-400">{count}</span>
          </p>
        </div>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          Increment Count
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Child1 count={count} />
        <Child2 />
      </div>
    </div>
  );
}
