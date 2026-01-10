import { useState, useMemo } from "react"; // Importamos useMemo
import {
  generateSensorData,
  performHeavyCalculation,
} from "../../utils/dataGenerator";
import { CheckCircle, Zap, RefreshCw } from "lucide-react";

const mockData = generateSensorData(50000);

export default function OptimizedMemo() {
  const [count, setCount] = useState(0);

  // ✅ SOLUCIÓN: useMemo memoriza el resultado.
  // Como [mockData] nunca cambia, el cálculo pesado SOLO se hace la primera vez.
  const stats = useMemo(() => {
    return performHeavyCalculation(mockData);
  }, [mockData]);

  return (
    <div className="space-y-6">
      <div className="bg-emerald-500/10 border border-emerald-500/50 p-4 rounded-lg flex items-center gap-3">
        <CheckCircle className="text-emerald-500" />
        <p className="text-sm text-emerald-200">
          <strong>Modo Optimizado:</strong> El cálculo está dentro de un{" "}
          <code>useMemo</code>. ¡El contador debería volar ahora!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-xs uppercase font-bold">
            Avg Pressure
          </p>
          <p className="text-2xl font-mono text-white">
            {stats.avgPressure.toFixed(2)} PSI
          </p>
        </div>
        {/* ... (el resto igual que el anterior) ... */}
      </div>

      <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
        <div className="flex-1 text-white">
          <h3 className="font-bold">UI Fluida</h3>
          <p className="text-sm text-slate-400">
            Toca el botón y mira el UI Heartbeat.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-3xl font-mono text-white w-12 text-center">
            {count}
          </span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Zap size={18} /> Incrementar
          </button>
        </div>
      </div>
    </div>
  );
}
