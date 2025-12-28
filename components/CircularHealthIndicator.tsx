'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

interface CircularHealthIndicatorProps {
  value: number;
  size?: number;
}

export default function CircularHealthIndicator({ value, size = 140 }: CircularHealthIndicatorProps) {
  const { language } = useLanguage();
  const radius = (size - 24) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  
  const getColor = () => {
    if (value >= 80) return '#2ECC71';
    if (value >= 60) return '#ff8c42';
    return '#E74C3C';
  };

  const color = getColor();

  return (
    <div className="flex flex-col items-center relative w-full h-full">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="14"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="14"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-1 sm:mb-2" style={{ color: color }}>
          {value}%
        </span>
        <span className="text-xs sm:text-sm font-semibold" style={{ color: color }}>
          {getTranslation(language, 'common.cropHealth')}
        </span>
      </div>
    </div>
  );
}

