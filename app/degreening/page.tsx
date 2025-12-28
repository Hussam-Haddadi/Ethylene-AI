'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

export default function DegreeningPage() {
  const { language } = useLanguage();
  const [duration, setDuration] = useState(24);
  const [aiEnabled, setAiEnabled] = useState(false);

  // Mock prediction
  const predictedDate = language === 'ar' ? 'الخميس الساعة 10:00 صباحاً' : 'Thursday at 10:00 AM';
  const currentColor = Math.min(100, 30 + (duration * 2));
  
  const getColorText = () => {
    if (currentColor < 50) return getTranslation(language, 'degreening.green');
    if (currentColor < 80) return getTranslation(language, 'degreening.lightOrange');
    return getTranslation(language, 'degreening.orange');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{getTranslation(language, 'degreening.title')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Color Gradient Visual */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-colors">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{getTranslation(language, 'degreening.fruitColor')}</h2>
            <div className="relative h-32 rounded-lg overflow-hidden mb-6">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to right, #2d7a5a 0%, #ff8c42 ${currentColor}%, #ff8c42 100%)`,
                }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-lg drop-shadow-lg">
                  {getColorText()}
                </span>
              </div>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{getTranslation(language, 'degreening.green')}</span>
              <span>{getTranslation(language, 'degreening.orange')}</span>
            </div>
          </div>

          {/* Control Panel */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-colors">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{getTranslation(language, 'degreening.controlPanel')}</h2>
            
            <div className="mb-6">
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-3">
                {getTranslation(language, 'degreening.injectionDuration', { hours: duration })}
              </label>
              <input
                type="range"
                min="12"
                max="48"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-agri-green"
                disabled={aiEnabled}
              />
              <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
                <span>12h</span>
                <span>48h</span>
              </div>
            </div>

            <button
              onClick={() => setAiEnabled(!aiEnabled)}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors mb-6 ${
                aiEnabled
                  ? 'bg-success-green hover:bg-green-600'
                  : 'bg-agri-green hover:bg-agri-green-light'
              }`}
            >
              {aiEnabled ? getTranslation(language, 'degreening.aiEnabled') : getTranslation(language, 'degreening.enableAI')}
            </button>

            {aiEnabled && (
              <div className="bg-ai-blue dark:bg-gray-700 border-2 border-agri-green rounded-lg p-4 transition-colors">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{getTranslation(language, 'degreening.aiPrediction')}</p>
                <p className="text-lg font-semibold text-agri-green">
                  {getTranslation(language, 'degreening.optimalColor', { date: predictedDate })}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Current Settings Summary */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{getTranslation(language, 'degreening.currentSettings')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-sm">{getTranslation(language, 'degreening.injectionTime')}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{duration} {language === 'ar' ? 'ساعة' : 'hours'}</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-sm">{getTranslation(language, 'degreening.controlStatus')}</p>
              <p className="text-2xl font-bold text-agri-green">
                {aiEnabled ? getTranslation(language, 'degreening.automatic') : getTranslation(language, 'degreening.manual')}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-sm">{getTranslation(language, 'degreening.currentColor')}</p>
              <p className="text-2xl font-bold text-agri-orange">
                {getColorText()}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

