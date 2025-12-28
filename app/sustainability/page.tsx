'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { sustainabilityMetrics } from '@/data/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

export default function SustainabilityPage() {
  const { language } = useLanguage();
  const [isRedirected, setIsRedirected] = useState(false);
  const [redirectedAmount, setRedirectedAmount] = useState(0);

  const handleRedirect = () => {
    if (!isRedirected) {
      setRedirectedAmount(300);
      setIsRedirected(true);
      
      // Show success message after a short delay
      setTimeout(() => {
        alert(getTranslation(language, 'sustainability.redirectSuccess', { kg: 300 }));
      }, 100);
    }
  };

  const totalWasteAvoided = sustainabilityMetrics.wasteAvoided + redirectedAmount;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">{getTranslation(language, 'sustainability.title')}</h1>

        {/* Main Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 border-l-4 border-success-green transition-colors">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{getTranslation(language, 'sustainability.wasteAvoided')}</h3>
              <span className="text-3xl sm:text-4xl">♻️</span>
            </div>
            <p className="text-3xl sm:text-4xl font-bold text-success-green mb-1 sm:mb-2">
              {totalWasteAvoided.toLocaleString()}
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{getTranslation(language, 'common.kg')}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 border-l-4 border-agri-green transition-colors">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{getTranslation(language, 'sustainability.lossAvoided')}</h3>
              <span className="text-3xl sm:text-4xl">💰</span>
            </div>
            <p className="text-3xl sm:text-4xl font-bold text-agri-green mb-1 sm:mb-2">
              {sustainabilityMetrics.lossAvoided.toLocaleString()}
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{getTranslation(language, 'common.sar')}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 border-l-4 border-agri-orange transition-colors">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{getTranslation(language, 'sustainability.carbonReduction')}</h3>
              <span className="text-3xl sm:text-4xl">🌱</span>
            </div>
            <p className="text-3xl sm:text-4xl font-bold text-agri-orange mb-1 sm:mb-2">
              {sustainabilityMetrics.carbonReduction}
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{getTranslation(language, 'common.ton')} CO₂</p>
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 transition-colors">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{getTranslation(language, 'sustainability.sustainabilityActions')}</h2>
          <div className="bg-ai-blue dark:bg-gray-700 border-2 border-agri-green rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 transition-colors">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-bold text-agri-green mb-1 sm:mb-2">
                  {getTranslation(language, 'sustainability.redirectDamaged')}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-1 sm:mb-2">
                  {isRedirected
                    ? getTranslation(language, 'sustainability.redirectSuccess', { kg: redirectedAmount }).split('\n')[0]
                    : getTranslation(language, 'sustainability.redirectDesc', { kg: 300 })}
                </p>
                {isRedirected && (
                  <p className="text-xs sm:text-sm text-agri-green font-semibold">
                    {getTranslation(language, 'sustainability.updated', { kg: redirectedAmount })}
                  </p>
                )}
              </div>
              <button
                onClick={handleRedirect}
                disabled={isRedirected}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition-colors whitespace-nowrap text-sm sm:text-base w-full sm:w-auto ${
                  isRedirected
                    ? 'bg-success-green text-white cursor-not-allowed'
                    : 'bg-agri-green text-white hover:bg-agri-green-light cursor-pointer'
                }`}
              >
                {isRedirected ? getTranslation(language, 'sustainability.redirected') : getTranslation(language, 'sustainability.redirectButton', { kg: 300 })}
              </button>
            </div>
          </div>
        </div>

        {/* Impact Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{getTranslation(language, 'sustainability.sustainabilityImpact')}</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.waterReduction')}</span>
                <span className="font-semibold text-agri-green">-15%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.energyEfficiency')}</span>
                <span className="font-semibold text-agri-green">+22%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.wasteReduction')}</span>
                <span className="font-semibold text-agri-green">-35%</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{getTranslation(language, 'sustainability.roi')}</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.monthlySavings')}</span>
                <span className="font-semibold text-agri-green">15,000 {getTranslation(language, 'common.sar')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.expectedROI')}</span>
                <span className="font-semibold text-agri-green">180%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">{getTranslation(language, 'sustainability.paybackPeriod')}</span>
                <span className="font-semibold text-agri-green">6.7 {getTranslation(language, 'sustainability.months')}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

