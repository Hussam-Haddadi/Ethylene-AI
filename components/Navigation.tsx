'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';
import { getTranslation } from '@/lib/translations';
import { useTheme } from '@/contexts/ThemeContext';

const navItems = [
  { href: '/', key: 'dashboard' },
  { href: '/alerts', key: 'alerts' },
  { href: '/harvest', key: 'harvest' },
  { href: '/degreening', key: 'degreening' },
  { href: '/history', key: 'history' },
  { href: '/sustainability', key: 'sustainability' },
];

export default function Navigation() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { zones, lastReadAlertState } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Get current red zones
  const currentRedZones = zones.filter(z => z.status === 'red');
  const currentAlertState = JSON.stringify(currentRedZones.map(z => ({ id: z.id, status: z.status })));
  
  // Check if there are new unread alerts
  const hasNewAlerts = lastReadAlertState !== currentAlertState && currentRedZones.length > 0;
  const alertCount = hasNewAlerts ? currentRedZones.length : 0;

  return (
    <nav className="bg-agri-green dark:bg-gray-800 text-white shadow-lg relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white via-opacity-5 to-transparent opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Logo className="h-8 sm:h-10" />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const label = getTranslation(language, `nav.${item.key}`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3 xl:px-4 py-2 rounded-lg text-xs xl:text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white bg-opacity-25 text-white shadow-lg backdrop-blur-sm'
                        : 'text-green-50 hover:bg-white hover:bg-opacity-15 hover:text-white'
                    }`}
                  >
                    {label}
                    {item.href === '/alerts' && alertCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-alert-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {alertCount}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-1 right-1/2 transform translate-x-1/2 w-1/2 h-0.5 bg-white rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>
            <button
              onClick={toggleTheme}
              className="relative px-3 py-2 rounded-xl text-sm font-semibold bg-white bg-opacity-10 hover:bg-opacity-25 border border-white border-opacity-20 hover:border-opacity-40 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg hover:scale-105 active:scale-95 min-w-[40px] h-[36px] group"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'التبديل إلى الوضع الفاتح'}
            >
              <span className="text-base transition-transform duration-300 group-hover:rotate-12">
                {theme === 'light' ? '🌙' : '☀️'}
              </span>
            </button>
            <button
              onClick={toggleLanguage}
              className="relative px-3 py-2 rounded-xl text-sm font-semibold bg-white bg-opacity-10 hover:bg-opacity-25 border border-white border-opacity-20 hover:border-opacity-40 transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 group"
              title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <span className="text-sm transition-transform duration-300 group-hover:rotate-12">🌐</span>
              <span className="font-bold text-white text-xs">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
          </div>

          {/* Mobile: Theme & Language buttons + Menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="relative px-2.5 py-2 rounded-lg text-sm bg-white bg-opacity-10 hover:bg-opacity-25 border border-white border-opacity-20 transition-all duration-300 flex items-center justify-center min-w-[36px] h-[36px]"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'التبديل إلى الوضع الفاتح'}
            >
              <span className="text-base">{theme === 'light' ? '🌙' : '☀️'}</span>
            </button>
            <button
              onClick={toggleLanguage}
              className="relative px-2.5 py-2 rounded-lg text-sm bg-white bg-opacity-10 hover:bg-opacity-25 border border-white border-opacity-20 transition-all duration-300 flex items-center justify-center gap-1"
              title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <span className="text-sm">🌐</span>
              <span className="font-bold text-white text-xs">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="px-3 py-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-25 border border-white border-opacity-20 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-white border-opacity-20 mt-2 pt-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const label = getTranslation(language, `nav.${item.key}`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`relative px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white bg-opacity-25 text-white shadow-lg backdrop-blur-sm'
                        : 'text-green-50 hover:bg-white hover:bg-opacity-15 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{label}</span>
                      {item.href === '/alerts' && alertCount > 0 && (
                        <span className="bg-alert-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {alertCount}
                        </span>
                      )}
                    </div>
                    {isActive && (
                      <span className="absolute bottom-2 right-1/2 transform translate-x-1/2 w-1/2 h-0.5 bg-white rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

