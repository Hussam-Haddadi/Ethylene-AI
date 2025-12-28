'use client';

import TemperatureIcon from '@/components/icons/TemperatureIcon';
import HumidityIcon from '@/components/icons/HumidityIcon';
import EthyleneIcon from '@/components/icons/EthyleneIcon';

interface SensorCardProps {
  label: string;
  value: string | number;
  unit: string;
  iconType?: 'temperature' | 'humidity' | 'ethylene';
}

export default function SensorCard({ label, value, unit, iconType }: SensorCardProps) {
  // Format number with appropriate decimal places
  const formatValue = (val: string | number): string => {
    if (typeof val === 'string') return val;
    // Round to 1 decimal place for temperature and humidity, 2 for ethylene
    if (unit.includes('°C') || unit.includes('C°') || unit.includes('%')) {
      return val.toFixed(1);
    }
    if (unit.includes('ppm')) {
      return val.toFixed(2);
    }
    return val.toFixed(1);
  };

  const renderIcon = () => {
    const iconClass = "w-8 h-8 text-agri-green ml-3";
    switch (iconType) {
      case 'temperature':
        return <TemperatureIcon className={iconClass} />;
      case 'humidity':
        return <HumidityIcon className={iconClass} />;
      case 'ethylene':
        return <EthyleneIcon className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border-l-4 border-agri-green h-full transition-colors">
      <div className="flex items-center justify-between h-full">
        <div className="flex-1">
          <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 font-medium">{label}</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-200 leading-tight">
            {formatValue(value)} <span className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-normal">{unit}</span>
          </p>
        </div>
        <div className="hidden sm:block">
          {renderIcon()}
        </div>
      </div>
    </div>
  );
}

