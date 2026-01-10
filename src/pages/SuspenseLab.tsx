import { lazy, Suspense, useState } from "react";
import { Loader2, Database } from "lucide-react";

// 🧊 Lazy Loading: El componente NO se descarga hasta que se necesita
const HeavyChart = lazy(() => {
  // Truco para simular internet lento y ver el Suspense en acción
  return new Promise((resolve) => {
    setTimeout(() => {
      // @ts-ignore
      resolve(import("../components/HeavyChart"));
    }, 2000);
  });
});

export default function SuspenseLab() {
  const [showChart, setShowChart] = useState(false);

  return (
    <div className="space-y-6">
      <div className="p-6 bg-slate-800/40 border border-slate-700 rounded-xl">
        <h2 className="text-white font-bold flex items-center gap-2 mb-4">
          <Database className="text-purple-400" /> Lazy Load & Suspense
        </h2>

        {!showChart ? (
          <button
            onClick={() => setShowChart(true)}
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg transition-all"
          >
            Cargar Módulo de Gráficos Pesados
          </button>
        ) : (
          /* 🔄 Suspense captura la "promesa" de carga y muestra el fallback */
          <Suspense
            fallback={
              <div className="flex items-center gap-2 text-purple-400 animate-pulse py-10 justify-center">
                <Loader2 className="animate-spin" />
                <span>Descargando binarios del motor...</span>
              </div>
            }
          >
            <HeavyChart />
          </Suspense>
        )}
      </div>
    </div>
  );
}
