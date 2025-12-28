'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { recommendMarket } from '@/data/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';
import { getTranslation, getZoneName, getCropName } from '@/lib/translations';

export default function HarvestPage() {
  const { language } = useLanguage();
  const { zones } = useData();
  const [isNotified, setIsNotified] = useState(false);
  const bestZone = zones[0];
  const marketRecommendation = recommendMarket(
    bestZone.quality?.brix || 11.5,
    bestZone.quality?.firmness || 14
  );

  const harvestStart = language === 'ar' ? '5 يناير' : 'Jan 5';
  const harvestEnd = language === 'ar' ? '8 يناير' : 'Jan 8';

  const handleNotifyLogistics = () => {
    alert(getTranslation(language, 'harvest.notifySuccess'));
    setIsNotified(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">{getTranslation(language, 'harvest.title')}</h1>

        {/* Timeline View */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 transition-colors">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">{getTranslation(language, 'harvest.optimalWindow')}</h2>
          <div className="relative">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="text-center flex-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-success-green rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
                  <span className="text-white font-bold text-xs sm:text-sm">{getTranslation(language, 'harvest.start')}</span>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 dark:text-white">{harvestStart}</p>
              </div>
              <div className="flex-1 h-2 bg-success-green mx-2 sm:mx-4"></div>
              <div className="text-center flex-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-agri-orange rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
                  <span className="text-white font-bold text-xs sm:text-sm">{getTranslation(language, 'harvest.end')}</span>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 dark:text-white">{harvestEnd}</p>
              </div>
            </div>
            <div className="text-center mt-4 space-y-2">
              <p className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'harvest.optimalDuration', { days: 4 })}</p>
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {getTranslation(language, 'harvest.recommendationReason')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {getTranslation(language, 'harvest.recommendationExplanation')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Market Recommendation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 transition-colors">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">{getTranslation(language, 'harvest.marketRecommendation')}</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-1 sm:mb-2">{getTranslation(language, 'harvest.basedOnQuality')}</p>
              <p className="text-2xl sm:text-3xl font-bold text-agri-green">{marketRecommendation}</p>
            </div>
            <div className="text-4xl sm:text-5xl lg:text-6xl">
              {marketRecommendation === 'Export-grade' ? '🌍' : 
               marketRecommendation === 'Local Market' ? '🏪' : '🥤'}
            </div>
          </div>
        </div>

        {/* Zone Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 transition-colors">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{getTranslation(language, 'harvest.zoneDetails')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{getTranslation(language, 'harvest.zone')}</p>
              <p className="text-xl font-semibold dark:text-white">{getZoneName(bestZone.id, language)}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{getTranslation(language, 'common.cropType')}</p>
              <p className="text-xl font-semibold dark:text-white">{getCropName(bestZone.cropType, language)}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{getTranslation(language, 'harvest.brix')}</p>
              <p className="text-xl font-semibold dark:text-white">{bestZone.quality?.brix.toFixed(1)} °Bx</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{getTranslation(language, 'harvest.firmness')}</p>
              <p className="text-xl font-semibold dark:text-white">{bestZone.quality?.firmness.toFixed(1)} lbf</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        {!isNotified && (
          <div className="bg-ai-blue dark:bg-gray-800 border-2 border-agri-green rounded-lg p-4 sm:p-6 transition-colors">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-agri-green mb-1 sm:mb-2">
                  {getTranslation(language, 'harvest.notifyLogistics')}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                  {getTranslation(language, 'harvest.notifyReady')}
                </p>
              </div>
              <button 
                onClick={handleNotifyLogistics}
                className="bg-agri-green text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-agri-green-light transition-colors whitespace-nowrap shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto text-sm sm:text-base"
              >
                {getTranslation(language, 'harvest.notifyButton')}
              </button>
            </div>
          </div>
        )}
        
        {/* Success Message */}
        {isNotified && (
          <div className="bg-success-green bg-opacity-10 dark:bg-success-green dark:bg-opacity-20 border-2 border-success-green rounded-lg p-6 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="text-xl font-bold text-success-green mb-1">
                  {getTranslation(language, 'harvest.notifyLogistics')}
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {getTranslation(language, 'harvest.notifySuccess')}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

