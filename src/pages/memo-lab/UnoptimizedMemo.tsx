import { useState } from "react";
import {
  generateSensorData,
  performHeavyCalculation,
} from "../../utils/dataGenerator";
import { Activity, AlertTriangle, RefreshCw } from "lucide-react";

// Generamos 50k puntos fuera del componente para no regenerarlos,
// pero el CÁLCULO sí ocurrirá adentro.
const mockData = generateSensorData(50000);

export default function UnoptimizedMemo() {
  const [count, setCount] = useState(0);
  const [showData, setShowData] = useState(false);

  // ❌ PROBLEMA: Este cálculo se ejecuta en CADA renderizado.
  // Si incrementas el contador, la UI se congelará porque este hilo bloquea todo.
  const stats = performHeavyCalculation(mockData);

  return (
    <div className="space-y-6">
      <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex items-center gap-3">
        <AlertTriangle className="text-red-500" />
        <p className="text-sm text-red-200">
          <strong>Modo No Optimizado:</strong> El cálculo de ingeniería se
          ejecuta en cada render. Observa el <strong>UI Heartbeat</strong> en el
          header cuando hagas clic en el botón.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-xs uppercase font-bold">
            Avg Pressure
          </p>
          <p className="text-2xl font-mono text-blue-400">
            {stats.avgPressure.toFixed(2)} PSI
          </p>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-xs uppercase font-bold">Max Temp</p>
          <p className="text-2xl font-mono text-orange-400">
            {stats.maxTemperature.toFixed(2)} °C
          </p>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-xs uppercase font-bold">Metric</p>
          <p className="text-2xl font-mono text-green-400">
            {Math.floor(stats.combinedMetric)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
        <div className="flex-1">
          <h3 className="font-bold text-white">Interacción de UI Sencilla</h3>
          <p className="text-sm text-slate-400">
            Este contador no tiene nada que ver con los datos del pozo.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-3xl font-mono text-white w-12 text-center">
            {count}
          </span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors active:scale-95"
          >
            <RefreshCw size={18} /> Incrementar
          </button>
        </div>
      </div>
    </div>
  );
}
