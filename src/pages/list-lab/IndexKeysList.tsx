// src/pages/list-lab/IndexKeysList.tsx
import { useState } from "react";
import SensorItem from "../../components/SensorItem";
import { AlertTriangle } from "lucide-react";

export default function IndexKeysList() {
  const [sensors, setSensors] = useState(["Sensor Alpha", "Sensor Beta"]);

  const addSensorAtTop = () => {
    setSensors([`Sensor ${Date.now()}`, ...sensors]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex gap-3 text-red-400">
        <AlertTriangle />
        <p className="text-sm">
          <strong>Peligro:</strong> Usando <code>index</code> como key. Escribe
          algo en un sensor y añade uno nuevo arriba.
        </p>
      </div>

      <button
        onClick={addSensorAtTop}
        className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
      >
        Añadir Sensor al Principio
      </button>

      <div className="grid gap-4">
        {sensors.map((s, index) => (
          <SensorItem key={index} label={s} />
        ))}
      </div>
    </div>
  );
}
