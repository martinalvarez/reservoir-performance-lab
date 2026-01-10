import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Beaker, Activity } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: LayoutProps) {
  const location = useLocation();

  // Función para determinar si el link está activo
  const isActive = (path: string) => location.pathname === path;

  // Función para mostrar el nombre legible de la vista actual
  const getCurrentViewName = () => {
    if (isActive("/memo-unoptimized")) return "MEMO / UNOPTIMIZED";
    if (isActive("/memo-optimized")) return "MEMO / OPTIMIZED";
    if (isActive("/callback-unoptimized")) return "CALLBACK / UNSTABLE";
    if (isActive("/callback-optimized")) return "CALLBACK / STABLE";
    if (isActive("/father")) return "FATHER COMPONENT";
    if (isActive("/suspense-lab")) return "SUSPENSE LAB";
    if (isActive("/id-keys-list")) return "ID KEYS LIST";
    if (isActive("/index-keys-list")) return "INDEX KEYS LIST";

    return "DASHBOARD";
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-900 text-slate-100">
      {/* --- Sidebar --- */}
      <aside className="w-64 border-r border-slate-700 bg-slate-800 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8 px-2">
          <Beaker className="text-blue-400" />
          <h1 className="font-bold text-lg tracking-tight">Reservoir Lab</h1>
        </div>

        <nav className="flex-1 space-y-6">
          {/* useMemo Group */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Performance: useMemo
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  to="/memo-unoptimized"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/memo-unoptimized")
                      ? "bg-red-500/20 text-red-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Standard Computation
                </Link>
              </li>
              <li>
                <Link
                  to="/memo-optimized"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/memo-optimized")
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Optimized Computation
                </Link>
              </li>
            </ul>
          </div>

          {/* useCallback Group */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Stability: useCallback
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  to="/callback-unoptimized"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/callback-unoptimized")
                      ? "bg-red-500/20 text-red-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Unstable References
                </Link>
              </li>
              <li>
                <Link
                  to="/callback-optimized"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/callback-optimized")
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Stable Callbacks
                </Link>
              </li>
            </ul>
          </div>

          {/* Father Group */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Performance: Father
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  to="/father"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/father")
                      ? "bg-red-500/20 text-red-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Father
                </Link>
              </li>
            </ul>
          </div>

          {/* Suspense Group */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              UX: Async Loading
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  to="/suspense-lab"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/suspense-lab")
                      ? "bg-purple-500/20 text-purple-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Suspense & Lazy
                </Link>
              </li>
            </ul>
          </div>

          {/* useMemo Group */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Performance: useMemo
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  to="/id-keys-list"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/id-keys-list")
                      ? "bg-red-500/20 text-red-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Id keys list
                </Link>
              </li>
              <li>
                <Link
                  to="/index-keys-list"
                  className={`block px-2 py-1.5 rounded transition-colors ${
                    isActive("/index-keys-list")
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "hover:bg-slate-700 text-slate-300"
                  }`}
                >
                  Index keys list
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Status bar */}
        <div className="mt-auto p-3 bg-slate-900/50 rounded-lg border border-slate-700">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-500">ENGINE:</span>
            <span className="text-green-400 flex items-center gap-1">
              <Activity size={12} className="animate-pulse" /> ACTIVE
            </span>
          </div>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 border-b border-slate-700 bg-slate-800/50 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-medium text-slate-400 font-mono">
              VIEW:
            </h2>
            <span className="text-sm text-white font-semibold">
              {getCurrentViewName()}
            </span>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 px-4 py-1.5 rounded-full border border-slate-700">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              UI Heartbeat
            </span>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
          </div>
        </header>

        <section className="p-8">{children}</section>
      </main>
    </div>
  );
}
