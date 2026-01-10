import { useState, useCallback } from "react";
import SensorMonitor from "../../components/SensorMonitor";
import { MousePointer2, ZapOff, Zap } from "lucide-react";

export default function CallbackComparison() {
  const [count, setCount] = useState(0);

  // ❌ FUNCIÓN INESTABLE:
  // Se recrea en cada render del padre.
  // Cada vez que 'count' cambia, esta función tiene una NUEVA dirección de memoria.
  const handleRefreshStandard = () => {
    console.log("Refresh Estándar ejecutado");
  };

  // ✅ FUNCIÓN ESTABLE (useCallback):
  // React guarda la dirección de memoria de esta función y la mantiene
  // IGUAL entre renders porque el array de dependencias [] está vacío.
  const handleRefreshOptimized = useCallback(() => {
    console.log("Refresh Optimizado ejecutado");
  }, []);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <MousePointer2 className="text-blue-400" />
          Estabilidad de Referencia (useCallback)
        </h2>
        <p className="text-slate-400">
          Toca el botón de incrementar. Verás en la consola que el Monitor con
          la función estándar se re-renderiza sin necesidad, mientras que el
          optimizado se queda quieto.
        </p>
      </header>

      {/* Control del Padre */}
      <div className="p-6 bg-slate-800/30 border border-slate-700 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-white font-semibold italic text-lg">
            State del Padre: {count}
          </p>
          <p className="text-xs text-slate-500">
            Cambiar este estado dispara un re-render de todo este archivo.
          </p>
        </div>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-500/20"
        >
          Incrementar Padre
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lado Inestable */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-red-400 text-sm font-bold uppercase tracking-widest">
            <ZapOff size={16} /> Inestable
          </div>
          <SensorMonitor
            label="Monitor de Presión"
            onRefresh={handleRefreshStandard}
          />
        </div>

        {/* Lado Optimizado */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold uppercase tracking-widest">
            <Zap size={16} /> Optimizado
          </div>
          <SensorMonitor
            label="Monitor de Temperatura"
            onRefresh={handleRefreshOptimized}
          />
        </div>
      </div>
    </div>
  );
}
