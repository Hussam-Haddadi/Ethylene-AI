'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/translations';

export default function NotFound() {
  const { language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{getTranslation(language, 'notFound.title')}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{getTranslation(language, 'notFound.message')}</p>
        <Link
          href="/"
          className="bg-agri-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-agri-green-light transition-colors"
        >
          {getTranslation(language, 'notFound.backHome')}
        </Link>
      </div>
    </div>
  );
}

