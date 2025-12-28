export interface SensorReading {
  ethylene: number;
  temperature: number;
  humidity: number;
}

export type CropType = 'orange' | 'tangerine' | 'lemon' | 'tomato' | 'onion';

export interface Zone {
  id: string;
  name: string;
  cropType: CropType;
  status: 'green' | 'orange' | 'red';
  location: string;
  googleMapsUrl: string;
  sensors: SensorReading;
  quality?: {
    brix: number;
    firmness: number;
    acidity: number;
  };
}

export interface HistoricalData {
  date: string;
  current: number;
  lastSeason: number;
}

export const mockSensorData: SensorReading = {
  ethylene: 0.12,
  temperature: 12,
  humidity: 90,
};

export const mockZones: Zone[] = [
  {
    id: 'zone-1',
    name: 'القسم (أ)',
    cropType: 'orange',
    status: 'green',
    location: '24.7136°N, 46.6753°E - المزرعة الشمالية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7136,46.6753',
    sensors: { ethylene: 0.08, temperature: 11, humidity: 88 },
    quality: { brix: 11.5, firmness: 14, acidity: 0.65 },
  },
  {
    id: 'zone-2',
    name: 'القسم (ب)',
    cropType: 'tangerine',
    status: 'green',
    location: '24.7145°N, 46.6762°E - المزرعة الشمالية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7145,46.6762',
    sensors: { ethylene: 0.10, temperature: 12, humidity: 89 },
    quality: { brix: 10.8, firmness: 15, acidity: 0.68 },
  },
  {
    id: 'zone-3',
    name: 'المستودع 3',
    cropType: 'lemon',
    status: 'orange',
    location: '24.7120°N, 46.6740°E - منطقة التخزين المركزية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7120,46.6740',
    sensors: { ethylene: 0.15, temperature: 13, humidity: 91 },
    quality: { brix: 12.0, firmness: 13, acidity: 0.62 },
  },
  {
    id: 'zone-4',
    name: 'المستودع 4',
    cropType: 'tomato',
    status: 'red',
    location: '24.7115°N, 46.6735°E - منطقة التخزين المركزية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7115,46.6735',
    sensors: { ethylene: 0.25, temperature: 14, humidity: 92 },
    quality: { brix: 12.5, firmness: 12, acidity: 0.60 },
  },
  {
    id: 'zone-5',
    name: 'القسم (ج)',
    cropType: 'onion',
    status: 'green',
    location: '24.7150°N, 46.6770°E - المزرعة الشمالية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7150,46.6770',
    sensors: { ethylene: 0.09, temperature: 11, humidity: 87 },
    quality: { brix: 11.2, firmness: 14.5, acidity: 0.66 },
  },
  {
    id: 'zone-6',
    name: 'المستودع 6',
    cropType: 'orange',
    status: 'green',
    location: '24.7100°N, 46.6720°E - منطقة التخزين الجنوبية',
    googleMapsUrl: 'https://www.google.com/maps?q=24.7100,46.6720',
    sensors: { ethylene: 0.07, temperature: 10, humidity: 86 },
    quality: { brix: 10.5, firmness: 16, acidity: 0.70 },
  },
];

export const historicalData: HistoricalData[] = [
  { date: 'نوفمبر', current: 0.08, lastSeason: 0.06 },
  { date: 'ديسمبر', current: 0.10, lastSeason: 0.07 },
  { date: 'يناير', current: 0.12, lastSeason: 0.08 },
  { date: 'فبراير', current: 0.14, lastSeason: 0.09 },
];

export const sustainabilityMetrics = {
  wasteAvoided: 1250,
  lossAvoided: 15000,
  carbonReduction: 1.2,
};

// AI Helper Functions
export function predictRipeness(ethylene: number, temperature: number): string {
  const risk = ethylene * temperature;
  if (risk > 3.0) return '48 hours';
  if (risk > 2.0) return '72 hours';
  return '96 hours';
}

export function recommendMarket(brix: number, firmness: number): string {
  if (brix >= 12 && firmness >= 14) return 'Export-grade';
  if (brix >= 10 && firmness >= 12) return 'Local Market';
  return 'Juice-only';
}

export function explainDecision(zone: Zone): string {
  if (zone.status === 'red') {
    return 'Based on accelerated ethylene levels and comparison with 2023 heatwave data, over-ripening is expected within 48 hours.';
  }
  if (zone.sensors.ethylene > 0.12) {
    return 'Ethylene levels are rising. Optimal harvest window is approaching.';
  }
  return 'Conditions are stable. Continue monitoring for optimal harvest timing.';
}

export function getRiskMitigationTips(zone: Zone, getTranslation: (key: string) => string): string[] {
  if (zone.status !== 'red') {
    return [];
  }

  const tips: string[] = [];
  
  // Tips based on ethylene levels
  if (zone.sensors.ethylene > 0.20) {
    tips.push(getTranslation('zone.aiTipReduceEthylene'));
    tips.push(getTranslation('zone.aiTipLowerTemp'));
  }
  
  // Tips based on temperature
  if (zone.sensors.temperature > 13) {
    tips.push(getTranslation('zone.aiTipCoolingSystem'));
  }
  
  // Tips based on humidity
  if (zone.sensors.humidity > 90) {
    tips.push(getTranslation('zone.aiTipReduceHumidity'));
  }
  
  // General emergency tips
  tips.push(getTranslation('zone.aiTipUrgentHarvest'));
  tips.push(getTranslation('zone.aiTipSeparateStorage'));
  tips.push(getTranslation('zone.aiTipIncreaseMonitoring'));
  
  // Quality-based tips
  if (zone.quality && zone.quality.firmness < 13) {
    tips.push(getTranslation('zone.aiTipLosingFirmness'));
  }
  
  return tips;
}

