import { useState } from "react";
import SensorMonitor from "../../components/SensorMonitor";

export default function UnoptimizedCallback() {
  const [count, setCount] = useState(0);

  // ❌ Se recrea en cada render
  const handleRefresh = () => {
    console.log("Refresh ejecutado");
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex justify-between items-center">
        <p className="text-white">
          Estado del Padre:{" "}
          <span className="text-2xl font-mono ml-4">{count}</span>
        </p>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="bg-blue-600 px-4 py-2 rounded-lg text-white"
        >
          Renderizar Padre
        </button>
      </div>
      <SensorMonitor label="Monitor Inestable" onRefresh={handleRefresh} />
    </div>
  );
}
