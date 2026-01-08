'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { countryCoordinates, CountryCoords } from '../data/countryCoordinates';
import 'leaflet/dist/leaflet.css';

interface CountryMapProps {
    country: string;
    className?: string;
}

// Component to handle map zoom/pan when country changes
function MapController({ coords }: { coords: CountryCoords }) {
    const map = useMap();

    useEffect(() => {
        map.flyTo([coords.lat, coords.lng], coords.zoom, {
            duration: 1.5,
        });
    }, [coords, map]);

    return null;
}

export default function CountryMap({ country, className = '' }: CountryMapProps) {
    const [mounted, setMounted] = useState(false);
    const coords = countryCoordinates[country] || { lat: 5, lng: 10, zoom: 4 };

    useEffect(() => {
        const checkMobile = () => {
            // 640px is the 'sm' breakpoint in Tailwind where the map becomes visible
            setMounted(window.innerWidth >= 640);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (!mounted) {
        return null; // Don't render map on mobile to avoid 0x0 container crashes
    }

    return (
        <div className={`rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 relative group ${className}`}>
            {/* Decorative glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity -z-10" />

            <MapContainer
                center={[coords.lat, coords.lng]}
                zoom={coords.zoom}
                scrollWheelZoom={false}
                zoomControl={false}
                dragging={false}
                doubleClickZoom={false}
                attributionControl={false}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                <MapController coords={coords} />
            </MapContainer>
        </div>
    );
}
