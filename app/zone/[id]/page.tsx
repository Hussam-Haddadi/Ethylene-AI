'use client';

import Navigation from '@/components/Navigation';
import GoogleMapsIcon from '@/components/GoogleMapsIcon';
import { getRiskMitigationTips } from '@/data/mockData';
import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';
import { getTranslation, getZoneName, getCropName } from '@/lib/translations';

export default function ZoneDetailsPage() {
  const { language } = useLanguage();
  const { zones } = useData();
  const params = useParams();
  const id = params.id as string;
  const zone = zones.find(z => z.id === id);

  if (!zone || !zone.quality) {
    notFound();
  }

  const riskTips = getRiskMitigationTips(zone, (key: string) => getTranslation(language, key));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">{getTranslation(language, 'zone.details', { zone: getZoneName(zone.id, language) })}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Sensor Data */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-5">{getTranslation(language, 'zone.sensorData')}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3">
                <span className="text-gray-600 dark:text-gray-400 font-medium">{getTranslation(language, 'common.ethylene')}</span>
                <span className="text-lg font-bold text-gray-800 dark:text-gray-200">{zone.sensors.ethylene.toFixed(2)} {getTranslation(language, 'common.ppm')}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3">
                <span className="text-gray-600 dark:text-gray-400 font-medium">{getTranslation(language, 'common.temperature')}</span>
                <span className="text-lg font-bold text-gray-800 dark:text-gray-200">{zone.sensors.temperature.toFixed(1)}{getTranslation(language, 'common.celsius')}</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-gray-600 dark:text-gray-400 font-medium">{getTranslation(language, 'common.humidity')}</span>
                <span className="text-lg font-bold text-gray-800 dark:text-gray-200">{zone.sensors.humidity.toFixed(1)}{getTranslation(language, 'common.percent')}</span>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-5">{getTranslation(language, 'zone.zoneStatus')}</h2>
            <div className="space-y-4">
              <div className={`inline-block px-5 py-2.5 rounded-lg text-white font-bold text-base ${
                zone.status === 'green' ? 'bg-success-green' :
                zone.status === 'orange' ? 'bg-agri-orange' :
                'bg-alert-red'
              }`}>
                {zone.status === 'green' ? getTranslation(language, 'zone.normal') :
                 zone.status === 'orange' ? getTranslation(language, 'zone.warning') :
                 getTranslation(language, 'zone.danger')}
              </div>
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 font-medium">{getTranslation(language, 'common.cropType')}</p>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-200">{getCropName(zone.cropType, language)}</p>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-5">{getTranslation(language, 'zone.location')}</h2>
            <div className="flex items-start">
              <span className={`text-2xl flex-shrink-0 ${language === 'ar' ? 'mr-3' : 'ml-3'}`}>📍</span>
              <div className="flex-1">
                <p className="text-gray-800 dark:text-gray-200 font-semibold text-base mb-4 leading-relaxed">{zone.location}</p>
                <a
                  href={zone.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 bg-agri-green text-white rounded-lg hover:bg-agri-green-light transition-colors text-sm font-semibold gap-2"
                >
                  <GoogleMapsIcon className="w-5 h-5" />
                  {getTranslation(language, 'alerts.openInGoogle')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* AI Risk Mitigation Tips - Only show if status is red */}
        {zone.status === 'red' && riskTips.length > 0 && (
          <div className="bg-red-50 dark:bg-red-950 border-2 border-alert-red rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 transition-colors">
            <div className="flex items-start mb-3 sm:mb-4">
              <div className="flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-alert-red mb-2">
                  {getTranslation(language, 'zone.aiTips')}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-3 sm:mb-4">
                  {getTranslation(language, 'zone.aiTipsDesc')}
                </p>
                <ul className="space-y-3">
                  {riskTips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-alert-red font-bold ml-3">•</span>
                      <span className="text-gray-800 dark:text-gray-200 flex-1">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Quality Metrics */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 transition-colors">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">{getTranslation(language, 'zone.qualityMetrics')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center p-4 sm:p-6 bg-ai-blue dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3 font-medium">{getTranslation(language, 'zone.brixLevel')}</p>
              <p className="text-3xl sm:text-4xl font-bold text-agri-green mb-1">{zone.quality.brix.toFixed(1)}</p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">°Bx</p>
            </div>
            <div className="text-center p-4 sm:p-6 bg-ai-blue dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3 font-medium">{getTranslation(language, 'zone.firmness')}</p>
              <p className="text-3xl sm:text-4xl font-bold text-agri-green mb-1">{zone.quality.firmness.toFixed(1)}</p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">lbf</p>
            </div>
            <div className="text-center p-4 sm:p-6 bg-ai-blue dark:bg-gray-700 rounded-lg transition-colors">
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3 font-medium">{getTranslation(language, 'zone.acidity')}</p>
              <p className="text-3xl sm:text-4xl font-bold text-agri-green mb-1">{zone.quality.acidity.toFixed(2)}</p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">pH</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

