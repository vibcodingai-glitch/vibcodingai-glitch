// Country center coordinates and zoom levels for map display
export interface CountryCoords {
    lat: number;
    lng: number;
    zoom: number;
}

export const countryCoordinates: Record<string, CountryCoords> = {
    "Nigeria": { lat: 9.0820, lng: 8.6753, zoom: 5 },
    "Ghana": { lat: 7.9465, lng: -1.0232, zoom: 6 },
    "Cameroon": { lat: 5.9631, lng: 10.1591, zoom: 5 },
    "Senegal": { lat: 14.4974, lng: -14.4524, zoom: 6 },
    "Ivory Coast": { lat: 7.5400, lng: -5.5471, zoom: 6 },
    "Gabon": { lat: -0.8037, lng: 11.6094, zoom: 6 },
    "Burkina Faso": { lat: 12.2383, lng: -1.5616, zoom: 6 },
    "Angola": { lat: -11.2027, lng: 17.8739, zoom: 5 },
};
