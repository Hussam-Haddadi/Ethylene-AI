'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

interface AIInsightCardProps {
  insight: string;
  explanation: string;
  cropType?: string;
}

export default function AIInsightCard({ insight, explanation, cropType }: AIInsightCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { language } = useLanguage();

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="bg-ai-blue dark:bg-gray-800 border-2 border-agri-green rounded-lg p-4 sm:p-6 cursor-pointer hover:shadow-lg transition-all"
      >
        <div className="flex items-start">
          <div className="flex-1">
            <h3 className="text-base sm:text-lg font-bold text-agri-green mb-2 sm:mb-3">{getTranslation(language, 'dashboard.aiRecommendation')}</h3>
            {cropType && (
              <div className="mb-2 sm:mb-3">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">{getTranslation(language, 'common.cropType')}: </span>
                <span className="text-sm sm:text-base font-semibold text-agri-green">{cropType}</span>
              </div>
            )}
            <p className="text-gray-800 dark:text-gray-200 text-sm sm:text-base leading-relaxed mb-2 sm:mb-3">{insight}</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">{getTranslation(language, 'dashboard.clickForDetails')}</p>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 lg:p-8 max-w-md mx-4 shadow-xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-agri-green mb-3 sm:mb-4">{getTranslation(language, 'dashboard.whyRecommendation')}</h2>
            <div className="bg-ai-blue dark:bg-gray-700 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
              <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">{explanation}</p>
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full bg-agri-green text-white py-2.5 px-4 rounded-lg hover:bg-agri-green-light transition-colors font-medium"
            >
              {getTranslation(language, 'dashboard.understood')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

