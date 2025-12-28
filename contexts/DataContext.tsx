'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { mockZones, mockSensorData, Zone, SensorReading } from '@/data/mockData';

interface DataContextType {
  zones: Zone[];
  sensorData: SensorReading;
  updateTimestamp: number;
  lastReadAlertState: string; // JSON string of last read alert zones
  markAlertsAsRead: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper function to generate random variation (±5% for sensors, ±2% for quality)
function addVariation(value: number, percentage: number = 5): number {
  const variation = (Math.random() * 2 - 1) * (percentage / 100);
  const result = value * (1 + variation);
  // Round to prevent excessive decimal places
  return Math.round(result * 100) / 100;
}

// Update zone data with realistic variations
function updateZoneData(zone: Zone): Zone {
  const updatedZone = { ...zone };
  
  // Update sensors with small variations
  updatedZone.sensors = {
    ethylene: Math.max(0.05, Math.min(0.3, addVariation(zone.sensors.ethylene, 8))),
    temperature: Math.max(8, Math.min(18, addVariation(zone.sensors.temperature, 5))),
    humidity: Math.max(80, Math.min(95, addVariation(zone.sensors.humidity, 3))),
  };

  // Update quality metrics with small variations
  if (updatedZone.quality) {
    updatedZone.quality = {
      brix: Math.max(10, Math.min(13, addVariation(updatedZone.quality.brix, 2))),
      firmness: Math.max(11, Math.min(17, addVariation(updatedZone.quality.firmness, 3))),
      acidity: Math.max(0.55, Math.min(0.75, addVariation(updatedZone.quality.acidity, 2))),
    };
  }

  // Update status based on ethylene levels
  if (updatedZone.sensors.ethylene < 0.10) {
    updatedZone.status = 'green';
  } else if (updatedZone.sensors.ethylene < 0.20) {
    updatedZone.status = 'orange';
  } else {
    updatedZone.status = 'red';
  }

  return updatedZone;
}

// Update sensor data with small variations
function updateSensorData(sensorData: SensorReading): SensorReading {
  return {
    ethylene: Math.max(0.08, Math.min(0.15, addVariation(sensorData.ethylene, 8))),
    temperature: Math.max(10, Math.min(15, addVariation(sensorData.temperature, 5))),
    humidity: Math.max(85, Math.min(93, addVariation(sensorData.humidity, 3))),
  };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [zones, setZones] = useState<Zone[]>(mockZones);
  const [sensorData, setSensorData] = useState<SensorReading>(mockSensorData);
  const [updateTimestamp, setUpdateTimestamp] = useState<number>(Date.now());
  const [lastReadAlertState, setLastReadAlertState] = useState<string>('');

  const markAlertsAsRead = () => {
    const redZones = zones.filter(z => z.status === 'red');
    const alertState = JSON.stringify(redZones.map(z => ({ id: z.id, status: z.status })));
    setLastReadAlertState(alertState);
  };

  useEffect(() => {
    // Update data every 30 seconds
    const interval = setInterval(() => {
      // Always base updates on original mock data to prevent drift
      setZones(() => mockZones.map(updateZoneData));
      setSensorData(() => updateSensorData(mockSensorData));
      setUpdateTimestamp(Date.now());
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <DataContext.Provider value={{ zones, sensorData, updateTimestamp, lastReadAlertState, markAlertsAsRead }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

