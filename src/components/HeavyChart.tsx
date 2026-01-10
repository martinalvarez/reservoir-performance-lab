// Simulamos un retraso artificial para que se note el Suspense
export default function HeavyChart() {
  return (
    <div className="p-10 bg-slate-800 border border-blue-500/30 rounded-xl text-center">
      <h3 className="text-blue-400 font-bold">Heatmap Engine Active</h3>
      <p className="text-slate-400 text-sm">Procesando capas sísmicas...</p>
    </div>
  );
}
