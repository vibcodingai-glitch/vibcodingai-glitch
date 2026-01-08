'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { countries } from './data/apps';
import { useApp } from './context/AppContext';
import LanguageToggle from './components/LanguageToggle';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { setCountry, language } = useApp();
  const [selected, setSelected] = useState('');

  const handleContinue = () => {
    if (selected) {
      setCountry(selected);
      router.push(`/dashboard/${encodeURIComponent(selected)}`);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col items-center justify-center relative overflow-hidden bg-gray-50 px-4 py-16 sm:py-8">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-white -z-10" />
      <div className="absolute top-0 left-0 w-full h-1 bg-[var(--primary)]" />

      {/* Header - Language Toggle */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-10">
        <LanguageToggle />
      </div>

      <div className="flex flex-col items-center max-w-2xl w-full relative z-0">
        {/* Logo */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="relative w-36 h-16 sm:w-48 sm:h-20">
            <Image
              src="/assets/NestleLogo.png"
              alt="Nestlé"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-[var(--primary)] mb-6 sm:mb-10 font-[family-name:var(--font-outfit)] leading-tight px-2">
          {language === 'en'
            ? 'Welcome to Nestlé CWAR Customer Supply Chain Application Catalogue'
            : 'Bienvenue au Catalogue des Applications de la Chaîne Client Nestlé CWAR'}
        </h1>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md p-6 sm:p-10 bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100"
        >
          <p className="text-center text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
            {language === 'en'
              ? 'Select your country to access the customer supply chain catalogue.'
              : 'Sélectionnez votre pays pour accéder au catalogue de la chaîne d\'approvisionnement client.'}
          </p>

          <div className="space-y-4 sm:space-y-6">
            {/* Dropdown */}
            <div className="relative group">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                suppressHydrationWarning
                className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl appearance-none text-gray-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all cursor-pointer text-base sm:text-lg font-medium"
              >
                <option value="" disabled>
                  {language === 'en' ? 'Select Country' : 'Sélectionnez le pays'}
                </option>
                {countries.sort().map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none group-hover:text-[var(--primary)] transition-colors" />
            </div>

            {/* Continue Button */}
            <button
              onClick={handleContinue}
              disabled={!selected}
              className="w-full py-3 sm:py-4 bg-[var(--primary)] text-white rounded-xl font-bold text-base sm:text-lg shadow-lg hover:bg-[#002a80] hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              {language === 'en' ? 'Continue' : 'Continuer'}
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 text-center text-gray-400 text-xs sm:text-sm px-4">
        © {new Date().getFullYear()} Nestlé Customer Supply Chain Solutions. All rights reserved.
      </div>
    </div>
  );
}
