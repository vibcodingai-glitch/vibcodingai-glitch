'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { AppData } from '../data/apps';
import { useApp } from '../context/AppContext';

interface AppCardProps {
    app: AppData;
}

export default function AppCard({ app }: AppCardProps) {
    const { language } = useApp();

    return (
        <motion.a
            href={app.appLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block group h-full touch-manipulation"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl active:shadow-lg border border-gray-100 transition-all duration-300 h-full flex flex-col items-center text-center relative overflow-hidden">
                {/* Hover decoration */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                {/* App Icon */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-3 sm:mb-4 p-2 bg-gray-50 rounded-xl sm:rounded-2xl group-hover:bg-blue-50 group-active:bg-blue-50 transition-colors">
                    <Image
                        src={app.appLogoLink}
                        alt={app.appName}
                        fill
                        className="object-contain p-1 sm:p-2"
                    />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-[var(--primary)] group-active:text-[var(--primary)] transition-colors">
                    {app.appName}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3 flex-grow">
                    {app.appDescription}
                </p>

                {/* Open Link - Always visible on mobile, hover on desktop */}
                <div className="mt-auto flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium text-[var(--primary)] sm:opacity-0 sm:group-hover:opacity-100 sm:transform sm:translate-y-2 sm:group-hover:translate-y-0 transition-all duration-300">
                    {language === 'en' ? 'Open Application' : 'Ouvrir l\'Application'}
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
            </div>
        </motion.a>
    );
}
