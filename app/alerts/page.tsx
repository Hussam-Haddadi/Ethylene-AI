'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import GoogleMapsIcon from '@/components/GoogleMapsIcon';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';
import { getTranslation, getZoneName, getCropName } from '@/lib/translations';

export default function AlertsPage() {
  const { language } = useLanguage();
  const { zones, markAlertsAsRead } = useData();
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Mark alerts as read when page is opened
  useEffect(() => {
    markAlertsAsRead();
  }, [markAlertsAsRead]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'green':
        return 'bg-success-green';
      case 'orange':
        return 'bg-agri-orange';
      case 'red':
        return 'bg-alert-red animate-pulse';
      default:
        return 'bg-gray-400';
    }
  };

  const alertZone = zones.find(z => z.status === 'red');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">{getTranslation(language, 'alerts.title')}</h1>

        {/* Alert Bar */}
        {alertZone && (
          <div className="bg-red-50 dark:bg-red-950 border-2 border-alert-red rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 flex items-center">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-alert-red rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
              <span className="text-white text-xs font-bold">!</span>
            </div>
            <span className="text-sm sm:text-base lg:text-lg font-semibold text-alert-red">
              {getTranslation(language, 'alerts.ethyleneRise', { zone: getZoneName(alertZone.id, language) })}
            </span>
          </div>
        )}

        {/* Zone Grid Map */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8" key={language}>
          {zones.map((zone) => (
            <div
              key={`${zone.id}-${language}`}
              className={`${getStatusColor(zone.status)} rounded-lg p-6 text-white shadow-md relative`}
            >
              <Link
                href={`/zone/${zone.id}`}
                className="block cursor-pointer hover:opacity-90 transition-opacity"
              >
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{getZoneName(zone.id, language)}</h3>
                <p className="text-xs sm:text-sm font-semibold mb-2 sm:mb-3 opacity-90">{getCropName(zone.cropType, language)}</p>
                <div className="text-xs sm:text-sm opacity-95 space-y-1 sm:space-y-1.5">
                  <p className="leading-relaxed">
                    <span>{getTranslation(language, 'common.ethylene')}</span>: <span>{zone.sensors.ethylene.toFixed(2)}</span> <span>{getTranslation(language, 'common.ppm')}</span>
                  </p>
                  <p className="leading-relaxed">
                    <span>{getTranslation(language, 'common.temperature')}</span>: <span>{zone.sensors.temperature.toFixed(1)}</span><span>{getTranslation(language, 'common.celsius')}</span>
                  </p>
                  <p className="leading-relaxed">
                    <span>{getTranslation(language, 'common.humidity')}</span>: <span>{zone.sensors.humidity.toFixed(1)}</span><span>{getTranslation(language, 'common.percent')}</span>
                  </p>
                </div>
              </Link>
              <a
                href={zone.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`absolute top-2 sm:top-3 bg-white bg-opacity-90 hover:bg-opacity-100 text-agri-green rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 shadow-lg hover:shadow-xl transition-all flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold ${
                  language === 'ar' ? 'left-2 sm:left-3' : 'right-2 sm:right-3'
                }`}
                onClick={(e) => e.stopPropagation()}
                title={getTranslation(language, 'alerts.openInGoogle')}
              >
                <GoogleMapsIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="whitespace-nowrap hidden sm:inline">Google Maps</span>
                <span className="whitespace-nowrap sm:hidden">Maps</span>
              </a>
            </div>
          ))}
        </div>

        {/* Zone Status Legend */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-5">{getTranslation(language, 'alerts.statusKey')}</h2>
          <div className="flex flex-wrap gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-success-green rounded flex-shrink-0"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{getTranslation(language, 'alerts.normalStatus')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-agri-orange rounded flex-shrink-0"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{getTranslation(language, 'alerts.warning')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-alert-red rounded flex-shrink-0 animate-pulse"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{getTranslation(language, 'alerts.danger')}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

