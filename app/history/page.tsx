'use client';

import Navigation from '@/components/Navigation';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { historicalData } from '@/data/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

export default function HistoryPage() {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{getTranslation(language, 'history.title')}</h1>

        {/* Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8 transition-colors">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{getTranslation(language, 'history.ethyleneLevels')}</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#1a5f3f" 
                strokeWidth={3}
                name={getTranslation(language, 'history.currentSeason')}
              />
              <Line 
                type="monotone" 
                dataKey="lastSeason" 
                stroke="#ff8c42" 
                strokeWidth={3}
                name={getTranslation(language, 'history.lastSeason')}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insight */}
        <div className="bg-ai-blue dark:bg-gray-800 border-2 border-agri-green rounded-lg p-8 transition-colors">
          <div className="flex items-start">
            <div>
              <h3 className="text-xl font-bold text-agri-green mb-3">{getTranslation(language, 'history.aiInsight')}</h3>
              <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                {getTranslation(language, 'history.aiDetected', { days: 4 })}
              </p>
            </div>
          </div>
        </div>

        {/* Key Metrics Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{getTranslation(language, 'history.avgEthylene')} - {language === 'ar' ? 'الحالي' : 'Current'}</p>
            <p className="text-3xl font-bold text-agri-green">0.11</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{getTranslation(language, 'common.ppm')}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{getTranslation(language, 'history.avgEthylene')} - {language === 'ar' ? 'السابق' : 'Last'}</p>
            <p className="text-3xl font-bold text-agri-orange">0.075</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{getTranslation(language, 'common.ppm')}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{getTranslation(language, 'history.difference')}</p>
            <p className="text-3xl font-bold text-alert-red">+47%</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{getTranslation(language, 'history.increase')}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

