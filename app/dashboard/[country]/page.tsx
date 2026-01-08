'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { appsData } from '../../data/apps';
import AppCard from '../../components/AppCard';
import LanguageToggle from '../../components/LanguageToggle';
import { useApp } from '../../context/AppContext';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Grid, MapPin, Layers, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

// Dynamic import for Leaflet (client-side only)
const CountryMap = dynamic(() => import('../../components/CountryMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl animate-pulse flex items-center justify-center">
            <MapPin className="w-8 h-8 text-blue-300" />
        </div>
    ),
});

export default function Dashboard() {
    const params = useParams();
    const { language, setCountry } = useApp();

    const countryParam = params?.country as string;
    const countryName = countryParam ? decodeURIComponent(countryParam) : '';

    useEffect(() => {
        if (countryName) {
            setCountry(countryName);
        }
    }, [countryName, setCountry]);

    // Filter apps
    const apps = appsData.filter(app => app.country === countryName);

    return (
        <div className="min-h-screen min-h-[100dvh] bg-gray-50 flex flex-col">
            {/* Navigation Bar */}
            <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
                    {/* Left: Logo */}
                    <Link href="/" className="relative w-24 h-10 sm:w-32 sm:h-12 transition-opacity hover:opacity-80">
                        <Image
                            src="/assets/NestleLogo.png"
                            alt="Nestlé"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </Link>

                    {/* Right: Actions - Desktop */}
                    <div className="hidden sm:flex items-center gap-4 md:gap-6">
                        <LanguageToggle />

                        <Link
                            href="/"
                            className="text-sm font-medium text-gray-500 hover:text-[var(--primary)] transition-colors flex items-center gap-1 group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span>{language === 'en' ? 'Change Country' : 'Changer de pays'}</span>
                        </Link>
                    </div>

                    {/* Right: Mobile Menu Button */}
                    <div className="flex sm:hidden items-center gap-3">
                        <LanguageToggle />
                        <Link
                            href="/"
                            className="p-2 text-gray-500 hover:text-[var(--primary)] transition-colors"
                            aria-label="Go back"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section with Map */}
            <section className="bg-gradient-to-br from-[var(--primary)] via-[#002a80] to-[#001a4d] text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 relative z-10">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
                        {/* Left: Country Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex-1"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                                <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                                {language === 'en' ? 'Selected Region' : 'Région Sélectionnée'}
                            </div>

                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 font-[family-name:var(--font-outfit)]">
                                {countryName}
                            </h1>

                            <p className="text-blue-100 text-sm sm:text-base lg:text-lg max-w-xl mb-4 sm:mb-6">
                                {language === 'en'
                                    ? 'Access customer supply chain solutions and applications available for this region.'
                                    : 'Accédez aux solutions et applications de la chaîne d\'approvisionnement client disponibles pour cette région.'}
                            </p>

                            {/* Stats */}
                            <div className="flex flex-wrap gap-4 sm:gap-6">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                        <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </div>
                                    <div>
                                        <div className="text-xl sm:text-2xl font-bold">{apps.length}</div>
                                        <div className="text-xs sm:text-sm text-blue-200">{language === 'en' ? 'Applications' : 'Applications'}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                        <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </div>
                                    <div>
                                        <div className="text-xl sm:text-2xl font-bold">Nestlé</div>
                                        <div className="text-xs sm:text-sm text-blue-200">CWAR</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Map - Hidden on small mobile, shown on tablet+ */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="hidden sm:block w-full sm:w-[280px] lg:w-[320px] h-[180px] sm:h-[200px] lg:h-[220px] flex-shrink-0"
                        >
                            <CountryMap country={countryName} className="w-full h-full" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 w-full">
                {/* Section Title */}
                <div className="mb-6 sm:mb-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-[family-name:var(--font-outfit)]">
                        {language === 'en' ? 'Available Applications' : 'Applications Disponibles'}
                    </h2>
                    <p className="text-gray-500 mt-1 text-sm sm:text-base">
                        {language === 'en'
                            ? 'Click on any application to open it in a new tab'
                            : 'Cliquez sur une application pour l\'ouvrir dans un nouvel onglet'}
                    </p>
                </div>

                {/* Grid - 1 column mobile, 2 tablet, 3 desktop */}
                {apps.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {apps.map((app, index) => (
                            <motion.div
                                key={`${app.appName}-${index}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="h-full"
                            >
                                <AppCard app={app} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12 sm:py-20 text-center bg-white rounded-2xl sm:rounded-3xl border border-dashed border-gray-200 px-4">
                        <Grid className="w-12 h-12 sm:w-16 sm:h-16 text-gray-200 mb-4" />
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                            {language === 'en' ? 'No Applications Found' : 'Aucune Application Trouvée'}
                        </h3>
                        <p className="text-gray-500 max-w-md text-sm sm:text-base">
                            {language === 'en'
                                ? `There are currently no customer supply chain applications listed for ${countryName}.`
                                : `Il n'y a actuellement aucune application de chaîne d'approvisionnement client répertoriée pour ${countryName}.`}
                        </p>
                        <Link
                            href="/"
                            className="mt-6 px-5 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm sm:text-base"
                        >
                            {language === 'en' ? 'Go Back' : 'Retourner'}
                        </Link>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 py-6 sm:py-8 mt-auto">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-xs sm:text-sm">
                    <p>© {new Date().getFullYear()} Nestlé Customer Supply Chain Solutions. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
