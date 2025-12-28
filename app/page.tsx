'use client';

import Navigation from '@/components/Navigation';
import CircularHealthIndicator from '@/components/CircularHealthIndicator';
import SensorCard from '@/components/SensorCard';
import AIInsightCard from '@/components/AIInsightCard';
import { explainDecision } from '@/data/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';
import { getTranslation, getZoneName, getCropName } from '@/lib/translations';
import { useMemo } from 'react';

export default function Home() {
  const { language } = useLanguage();
  const { zones, sensorData } = useData();
  
  // Calculate health score based on zones status
  const healthScore = useMemo(() => {
    const greenCount = zones.filter(z => z.status === 'green').length;
    const orangeCount = zones.filter(z => z.status === 'orange').length;
    const redCount = zones.filter(z => z.status === 'red').length;
    const total = zones.length;
    return Math.round((greenCount * 100 + orangeCount * 70 + redCount * 30) / total);
  }, [zones]);

  const recommendedZone = zones[0];
  const aiInsight = recommendedZone 
    ? getTranslation(language, 'dashboard.startHarvest', { zone: getZoneName(recommendedZone.id, language) })
    : getTranslation(language, 'dashboard.startHarvest', { zone: 'N/A' });
  const aiExplanation = recommendedZone ? explainDecision(recommendedZone) : '';

  // Calculate average quality
  const avgQuality = useMemo(() => {
    const totalBrix = zones.reduce((sum, zone) => sum + (zone.quality?.brix || 0), 0);
    return (totalBrix / zones.length).toFixed(1);
  }, [zones]);

  // Count alerts
  const alertCount = zones.filter(z => z.status === 'red').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">{getTranslation(language, 'dashboard.title')}</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Health Indicator */}
          <div className="lg:col-span-1 flex justify-center items-center bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sm:p-8 lg:p-10 min-h-[240px] sm:min-h-[280px] transition-colors">
            <CircularHealthIndicator value={healthScore} size={140} />
          </div>

          {/* Sensor Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <SensorCard
              label={getTranslation(language, 'common.ethylene')}
              value={sensorData.ethylene}
              unit={getTranslation(language, 'common.ppm')}
              iconType="ethylene"
            />
            <SensorCard
              label={getTranslation(language, 'common.temperature')}
              value={sensorData.temperature}
              unit={getTranslation(language, 'common.celsius')}
              iconType="temperature"
            />
            <SensorCard
              label={getTranslation(language, 'common.humidity')}
              value={sensorData.humidity}
              unit={getTranslation(language, 'common.percent')}
              iconType="humidity"
            />
          </div>
        </div>

        {/* AI Insight Card */}
        {recommendedZone && (
          <div className="mb-10">
            <AIInsightCard 
              insight={aiInsight} 
              explanation={aiExplanation}
              cropType={getCropName(recommendedZone.cropType, language)}
            />
          </div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 font-medium">{getTranslation(language, 'common.activeZones')}</p>
            <p className="text-2xl sm:text-3xl font-bold text-agri-green">{zones.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 font-medium">{getTranslation(language, 'common.alerts')}</p>
            <p className="text-2xl sm:text-3xl font-bold text-alert-red">{alertCount}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 font-medium">{getTranslation(language, 'common.avgQuality')}</p>
            <p className="text-2xl sm:text-3xl font-bold text-agri-orange">{avgQuality}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 font-medium">{getTranslation(language, 'common.timeToHarvest')}</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-200">48h</p>
          </div>
        </div>
      </main>
    </div>
  );
}

