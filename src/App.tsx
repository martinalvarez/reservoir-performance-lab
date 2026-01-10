import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import UnoptimizedMemo from "./pages/memo-lab/UnoptimizedMemo";
import OptimizedMemo from "./pages/memo-lab/OptimizedMemo";
// ... otros imports
// import CallbackComparison from "./pages/callback-lab/CallbackComparison";
import UnoptimizedCallback from "./pages/callback-lab/UnoptimizedCallback";
import OptimizedCallback from "./pages/callback-lab/OptimizedCallback";
import Father from "./pages/Father";
import SuspenseLab from "./pages/SuspenseLab";
import IdKeysList from "./pages/list-lab/IdKeysList";
import IndexKeysList from "./pages/list-lab/IndexKeysList";

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Redirigir la raíz al laboratorio no optimizado para empezar la prueba */}
          <Route path="/" element={<Navigate to="/memo-unoptimized" />} />

          <Route path="/memo-unoptimized" element={<UnoptimizedMemo />} />
          <Route path="/memo-optimized" element={<OptimizedMemo />} />

          {/* Próximamente agregaremos los de useCallback */}
          {/* <Route path="/callback-lab" element={<CallbackComparison />} /> */}

          <Route
            path="/callback-unoptimized"
            element={<UnoptimizedCallback />}
          />
          <Route path="/callback-optimized" element={<OptimizedCallback />} />
          <Route path="/father" element={<Father />} />
          {/* Ruta para Suspense Lab */}
          <Route path="/suspense-lab" element={<SuspenseLab />} />

          <Route path="/memo-unoptimized" element={<UnoptimizedMemo />} />
          <Route path="/memo-optimized" element={<OptimizedMemo />} />

          <Route path="/id-keys-list" element={<IdKeysList />} />
          <Route path="/index-keys-list" element={<IndexKeysList />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
