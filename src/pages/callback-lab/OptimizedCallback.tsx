import { useState, useCallback } from "react";
import SensorMonitor from "../../components/SensorMonitor";

export default function OptimizedCallback() {
  const [count, setCount] = useState(0);

  // ✅ React mantiene la misma referencia en memoria
  const handleRefresh = useCallback(() => {
    console.log("Refresh ejecutado");
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex justify-between items-center">
        <p className="text-white">
          Estado del Padre:{" "}
          <span className="text-2xl font-mono ml-4">{count}</span>
        </p>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="bg-emerald-600 px-4 py-2 rounded-lg text-white"
        >
          Renderizar Padre
        </button>
      </div>
      <SensorMonitor label="Monitor Estable" onRefresh={handleRefresh} />
    </div>
  );
}
