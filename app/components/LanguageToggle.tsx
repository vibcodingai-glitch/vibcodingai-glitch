'use client';

import { useApp } from '../context/AppContext';

export default function LanguageToggle() {
    const { language, setLanguage } = useApp();

    return (
        <div className="flex items-center gap-1 sm:gap-2 bg-white/10 backdrop-blur-md border border-gray-200 sm:border-white/20 p-0.5 sm:p-1 rounded-full shadow-sm">
            <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 touch-manipulation ${language === 'en'
                    ? 'bg-white text-[var(--primary)] shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 active:text-gray-900 bg-transparent'
                    }`}
                aria-label="Switch to English"
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('fr')}
                className={`px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 touch-manipulation ${language === 'fr'
                    ? 'bg-white text-[var(--primary)] shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 active:text-gray-900 bg-transparent'
                    }`}
                aria-label="Switch to French"
            >
                FR
            </button>
        </div>
    );
}
