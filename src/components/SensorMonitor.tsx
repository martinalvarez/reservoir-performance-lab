import { memo } from "react";
import { Activity } from "lucide-react";

interface MonitorProps {
  label: string;
  onRefresh: () => void;
}

const SensorMonitor = memo(({ label, onRefresh }: MonitorProps) => {
  // Este log es vital para ver la falla en la consola
  console.log(`%c 🛰️ Renderizando Monitor: ${label}`, "color: #3b82f6");

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-slate-300 font-medium flex items-center gap-2">
          <Activity size={16} className="text-blue-400" />
          {label}
        </h3>
      </div>
      <p className="text-xs text-slate-500 italic">
        Si ves el log en azul en la consola, este componente se volvió a
        dibujar.
      </p>
      <button
        onClick={onRefresh}
        className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm"
      >
        Simular Refresh
      </button>
    </div>
  );
});

export default SensorMonitor;
