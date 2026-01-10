// src/pages/list-lab/IdKeysList.tsx
import { useState } from "react";
import SensorItem from "../../components/SensorItem";
import { CheckCircle } from "lucide-react";

export default function IdKeysList() {
  const [sensors, setSensors] = useState([
    { id: "1", name: "Sensor Alpha" },
    { id: "2", name: "Sensor Beta" },
  ]);

  const addSensorAtTop = () => {
    const newSensor = {
      id: Date.now().toString(),
      name: `Sensor ${Date.now()}`,
    };
    setSensors([newSensor, ...sensors]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-emerald-500/10 border border-emerald-500/50 p-4 rounded-lg flex gap-3 text-emerald-400">
        <CheckCircle />
        <p className="text-sm">
          <strong>Correcto:</strong> Usando un <code>id</code> único. El estado
          se queda con su dueño.
        </p>
      </div>

      <button
        onClick={addSensorAtTop}
        className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm"
      >
        Añadir Sensor al Principio
      </button>

      <div className="grid gap-4">
        {sensors.map((s) => (
          <SensorItem key={s.id} label={s.name} />
        ))}
      </div>
    </div>
  );
}
