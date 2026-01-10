// src/types/reservoir.ts

/**
 * Represents a single sensor reading from a wellbore.
 */
export interface ReservoirNode {
  id: string;
  timestamp: number;
  pressure: number; // Measured in PSI
  temperature: number; // Measured in Celsius
  flowRate: number; // Measured in barrels per day
  depth: number; // True Vertical Depth (TVD)
}

/**
 * Summary statistics for a reservoir data collection.
 */
export interface ReservoirStats {
  avgPressure: number;
  maxTemperature: number;
  totalFlow: number;
  combinedMetric: number; // The result of our heavy math
}
