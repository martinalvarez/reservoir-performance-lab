// src/utils/dataGenerator.ts
import { ReservoirNode, ReservoirStats } from "../types/reservoir";

/**
 * Generates an array of synthetic reservoir readings.
 * High count (50k+) helps visualize performance bottlenecks.
 */
export const generateSensorData = (count: number): ReservoirNode[] => {
  const data: ReservoirNode[] = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: crypto.randomUUID(),
      timestamp: Date.now() - i * 1000,
      pressure: 2000 + Math.random() * 1000,
      temperature: 70 + Math.random() * 50,
      flowRate: Math.random() * 120,
      depth: 1500 + i * 0.1,
    });
  }
  return data;
};

/**
 * Simulates an intensive Pressure Transient Analysis calculation.
 * This function is intentionally inefficient to block the UI thread.
 */
export const performHeavyCalculation = (
  data: ReservoirNode[]
): ReservoirStats => {
  console.log(
    "%c 🧪 STARTING HEAVY CALCULATION...",
    "color: #fbbf24; font-weight: bold;"
  );
  const start = performance.now();

  let totalPressure = 0;
  let maxTemp = 0;
  let totalFlow = 0;
  let combinedMetric = 0;

  // Artificial complexity: we iterate multiple times over the large array
  // to simulate a CPU-bound physics engine or complex simulation.
  for (let iteration = 0; iteration < 400; iteration++) {
    data.forEach((node) => {
      totalPressure += node.pressure;
      if (node.temperature > maxTemp) maxTemp = node.temperature;
      totalFlow += node.flowRate;
      // Heavy math: square roots and trigonometry
      combinedMetric += Math.sqrt(
        Math.log(node.pressure) * Math.atan(node.temperature)
      );
    });
  }

  const end = performance.now();
  const timeTaken = (end - start).toFixed(2);
  console.log(
    `%c ✅ CALCULATION FINISHED: ${timeTaken}ms`,
    "color: #4ade80; font-weight: bold;"
  );

  return {
    avgPressure: totalPressure / (data.length * 400),
    maxTemperature: maxTemp,
    totalFlow: totalFlow / 400,
    combinedMetric: combinedMetric,
  };
};
