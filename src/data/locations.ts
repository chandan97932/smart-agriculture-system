import { FarmLocation } from '../types';

export const INDIAN_FARM_LOCATIONS: FarmLocation[] = [
  {
    id: 'loc-ludhiana',
    name: 'Ludhiana, Punjab',
    district: 'Ludhiana',
    state: 'Punjab',
    region: 'North',
    lat: 30.901,
    lng: 75.8573,
    climateZone: 'Trans-Gangetic Plains (Semi-Arid Sub-Tropical)',
    soilType: 'Alluvial Loamy Sand (Fertile Indo-Gangetic)',
    majorCrops: ['Sharbati Winter Wheat', 'Pusa Basmati 1121', 'Yellow Mustard (Sarson)', 'Fodder Berseem'],
    weatherTemp: 28,
    weatherCondition: 'Partly Sunny & Clear',
    humidity: 56,
    rainfallProbability: 25,
    mandiBenchmark: 'Khanna Grain Mandi (Asia Largest)',
    ndviAverage: 0.82,
  },
  {
    id: 'loc-karnal',
    name: 'Karnal, Haryana',
    district: 'Karnal',
    state: 'Haryana',
    region: 'North',
    lat: 29.6857,
    lng: 76.9905,
    climateZone: 'Upper Gangetic Plain Zone',
    soilType: 'Clayey Alluvium with High Organic Matter',
    majorCrops: ['Basmati Paddy', 'HD-3086 Wheat', 'Co-0238 Sugarcane', 'Hybrid Maize'],
    weatherTemp: 29,
    weatherCondition: 'Warm & Humid',
    humidity: 62,
    rainfallProbability: 40,
    mandiBenchmark: 'Karnal Anaj Mandi',
    ndviAverage: 0.79,
  },
  {
    id: 'loc-nashik',
    name: 'Nashik, Maharashtra',
    district: 'Nashik',
    state: 'Maharashtra',
    region: 'West',
    lat: 19.9975,
    lng: 73.7898,
    climateZone: 'Western Ghats Sub-Humid & Deccan Plateau',
    soilType: 'Regur Black Basaltic Soil',
    majorCrops: ['Thompson Seedless Grapes', 'Red Onion (Kanda)', 'Pomegranate', 'Soybean'],
    weatherTemp: 27,
    weatherCondition: 'Pleasant & Breezy',
    humidity: 50,
    rainfallProbability: 15,
    mandiBenchmark: 'Lasalgaon Onion Mandi (National Hub)',
    ndviAverage: 0.75,
  },
  {
    id: 'loc-anand',
    name: 'Anand, Gujarat',
    district: 'Anand',
    state: 'Gujarat',
    region: 'West',
    lat: 22.5645,
    lng: 72.9289,
    climateZone: 'Gujarat Plains & Charotar Region',
    soilType: 'Goradu (Sandy Loam) & Medium Black',
    majorCrops: ['Bt Desi Cotton', 'Groundnut', 'Tobacco', 'Cumin (Jeera)', 'Castor'],
    weatherTemp: 32,
    weatherCondition: 'Sunny & Dry',
    humidity: 48,
    rainfallProbability: 10,
    mandiBenchmark: 'Anand APMC Market',
    ndviAverage: 0.73,
  },
  {
    id: 'loc-varanasi',
    name: 'Varanasi, Uttar Pradesh',
    district: 'Varanasi',
    state: 'Uttar Pradesh',
    region: 'North',
    lat: 25.3176,
    lng: 82.9739,
    climateZone: 'Middle Gangetic Plains (Sub-Humid)',
    soilType: 'Deep Old Alluvium (Bangar & Khadar)',
    majorCrops: ['Sona Masoori Rice', 'Winter Wheat', 'Table Potato', 'Green Peas'],
    weatherTemp: 30,
    weatherCondition: 'Partly Cloudy',
    humidity: 65,
    rainfallProbability: 35,
    mandiBenchmark: 'Varanasi Mandi Samiti',
    ndviAverage: 0.78,
  },
  {
    id: 'loc-patna',
    name: 'Patna, Bihar',
    district: 'Patna',
    state: 'Bihar',
    region: 'East',
    lat: 25.5941,
    lng: 85.1376,
    climateZone: 'Middle Gangetic Plains',
    soilType: 'Calcareous Alluvial Sandy Loam',
    majorCrops: ['Rabi Maize', 'Swarna Sub-1 Rice', 'Lentils (Masoor)', 'Shahi Litchi'],
    weatherTemp: 31,
    weatherCondition: 'Humid & Overcast',
    humidity: 70,
    rainfallProbability: 55,
    mandiBenchmark: 'Bazar Samiti Gulzarbagh',
    ndviAverage: 0.77,
  },
  {
    id: 'loc-indore',
    name: 'Indore, Madhya Pradesh',
    district: 'Indore',
    state: 'Madhya Pradesh',
    region: 'Central',
    lat: 22.7196,
    lng: 75.8577,
    climateZone: 'Malwa Semi-Arid Plateau',
    soilType: 'Deep Medium Black Cotton Soil',
    majorCrops: ['Sharbati Premium Wheat', 'JS-335 Soybean', 'Chickpea (Chana)', 'Garlic'],
    weatherTemp: 29,
    weatherCondition: 'Clear Blue Sky',
    humidity: 45,
    rainfallProbability: 10,
    mandiBenchmark: 'Choithram Mandi Indore',
    ndviAverage: 0.80,
  },
  {
    id: 'loc-guntur',
    name: 'Guntur, Andhra Pradesh',
    district: 'Guntur',
    state: 'Andhra Pradesh',
    region: 'South',
    lat: 16.3067,
    lng: 80.4365,
    climateZone: 'Southern Coastal Plains',
    soilType: 'Coastal Alluvium & Deep Black Soil',
    majorCrops: ['Guntur Red Sannam Chilli', 'BPT-5204 Rice', 'Cotton', 'Turmeric'],
    weatherTemp: 33,
    weatherCondition: 'Hot & Humid',
    humidity: 72,
    rainfallProbability: 30,
    mandiBenchmark: 'Guntur Mirchi Yard (Asia Premier)',
    ndviAverage: 0.76,
  },
  {
    id: 'loc-thanjavur',
    name: 'Thanjavur, Tamil Nadu',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    region: 'South',
    lat: 10.787,
    lng: 79.1378,
    climateZone: 'Cauvery River Delta (Rice Bowl)',
    soilType: 'Heavy Clayey Riverine Alluvium',
    majorCrops: ['Kuruvai / Samba Paddy', 'Tender Coconut', 'Grand Naine Banana', 'Black Gram'],
    weatherTemp: 31,
    weatherCondition: 'Tropical Sunny',
    humidity: 68,
    rainfallProbability: 20,
    mandiBenchmark: 'Thanjavur Regulated Market',
    ndviAverage: 0.84,
  },
  {
    id: 'loc-belagavi',
    name: 'Belagavi, Karnataka',
    district: 'Belagavi',
    state: 'Karnataka',
    region: 'South',
    lat: 15.8497,
    lng: 74.4977,
    climateZone: 'Northern Dry & Transition Zone',
    soilType: 'Red Loam & Medium Black Basalt',
    majorCrops: ['Sugarcane (VSI-434)', 'Arecanut', 'Soybean', 'Hybrid Maize'],
    weatherTemp: 26,
    weatherCondition: 'Mild & Breezy',
    humidity: 58,
    rainfallProbability: 20,
    mandiBenchmark: 'Belgaum APMC Sub-Yard',
    ndviAverage: 0.78,
  },
  {
    id: 'loc-ganganagar',
    name: 'Sri Ganganagar, Rajasthan',
    district: 'Sri Ganganagar',
    state: 'Rajasthan',
    region: 'North',
    lat: 29.9038,
    lng: 73.8772,
    climateZone: 'Indira Gandhi Canal Irrigated Arid Zone',
    soilType: 'Sandy Loam & Desert Alluvial',
    majorCrops: ['Pusa Bold Mustard', 'Guar Gum', 'American Cotton', 'Barley'],
    weatherTemp: 34,
    weatherCondition: 'Bright Sunny & Arid',
    humidity: 32,
    rainfallProbability: 5,
    mandiBenchmark: 'Sri Ganganagar Krishi Upaj Mandi',
    ndviAverage: 0.72,
  },
  {
    id: 'loc-burdwan',
    name: 'Burdwan, West Bengal',
    district: 'Purba Bardhaman',
    state: 'West Bengal',
    region: 'East',
    lat: 23.2324,
    lng: 87.8615,
    climateZone: 'Lower Gangetic Plain Alluvial',
    soilType: 'Gangetic Clayey Loam (High Silt)',
    majorCrops: ['Aman & Boro Paddy', 'Tossa Jute', 'Jyoti Potato', 'Rapeseed Mustard'],
    weatherTemp: 29,
    weatherCondition: 'Humid & Overcast',
    humidity: 78,
    rainfallProbability: 60,
    mandiBenchmark: 'Memari Krishak Mandi',
    ndviAverage: 0.83,
  },
];

export const DEFAULT_FARM_LOCATION = INDIAN_FARM_LOCATIONS[0]; // Ludhiana, Punjab

// Haversine distance calculator in kilometers
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Find closest Indian Agricultural hub
export function findNearestIndianLocation(lat: number, lng: number): FarmLocation {
  let closest = INDIAN_FARM_LOCATIONS[0];
  let minDistance = Infinity;

  for (const loc of INDIAN_FARM_LOCATIONS) {
    const dist = calculateDistanceKm(lat, lng, loc.lat, loc.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closest = loc;
    }
  }

  return closest;
}

// Search locations by name, district, state, or crop
export function searchLocations(query: string): FarmLocation[] {
  if (!query || !query.trim()) return INDIAN_FARM_LOCATIONS;
  const q = query.toLowerCase().trim();
  return INDIAN_FARM_LOCATIONS.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.district.toLowerCase().includes(q) ||
      l.state.toLowerCase().includes(q) ||
      l.region.toLowerCase().includes(q) ||
      l.mandiBenchmark.toLowerCase().includes(q) ||
      l.majorCrops.some((c) => c.toLowerCase().includes(q))
  );
}

// Live Geolocation with OpenStreetMap Reverse Geocoding and Nearest Match Fallback
export async function detectCurrentGeolocation(): Promise<{
  lat: number;
  lng: number;
  displayName: string;
  matchedLocation: FarmLocation;
  isExactGps: boolean;
}> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        const nearest = findNearestIndianLocation(lat, lng);
        let customDisplayName = `${nearest.district}, ${nearest.state}`;

        // Attempt reverse geocoding via OpenStreetMap Nominatim for exact city/village
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 4000);

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`,
            {
              headers: { 'Accept-Language': 'en' },
              signal: controller.signal,
            }
          );
          clearTimeout(timeoutId);

          if (response.ok) {
            const data = await response.json();
            const addr = data.address || {};
            const city =
              addr.city ||
              addr.town ||
              addr.village ||
              addr.county ||
              addr.state_district ||
              nearest.district;
            const state = addr.state || nearest.state;
            customDisplayName = `${city}, ${state}`;
          }
        } catch (e) {
          // Fallback gracefully to nearest location if reverse geocoding is slow or blocked
          console.warn('Reverse geocoding timed out or failed, using nearest district hub:', e);
        }

        resolve({
          lat,
          lng,
          displayName: customDisplayName,
          matchedLocation: {
            ...nearest,
            name: customDisplayName,
            lat,
            lng,
          },
          isExactGps: true,
        });
      },
      (err) => {
        let msg = 'Could not access GPS location.';
        if (err.code === 1) msg = 'Location permission was denied. Please allow location access.';
        else if (err.code === 2) msg = 'Position unavailable. Check your network or GPS.';
        else if (err.code === 3) msg = 'Location request timed out.';
        reject(new Error(msg));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}
