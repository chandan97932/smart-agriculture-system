export type ActiveTab = 'dashboard' | 'mandi-prices' | 'irrigation' | 'analytics' | 'alerts' | 'crop-doctor';

export type LanguageCode = 'en-IN' | 'hi' | 'pa' | 'mr' | 'te' | 'ta' | 'gu' | 'bn';

export type CropSeason = 'All' | 'Kharif (खरीफ)' | 'Rabi (रबी)' | 'Zaid / Summer (जायद)' | 'Cash Crop (नकदी)' | 'Vegetables & Fruits (सब्जी/फल)';

export interface PriceHistoryPoint {
  date: string;
  price: number; // in ₹/Quintal or ₹/Kg
  volumeTonnes: number;
  msp?: number;
  projected?: boolean;
}

export interface SeasonalCropMarketItem {
  id: string;
  cropName: string;
  hindiName: string;
  variety: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Cash' | 'Horticulture';
  seasonBadge: string;
  iconEmoji: string;
  mandiName: string;
  state: string;
  district: string;
  currentPrice: number; // in ₹ per Quintal
  minPrice: number;
  maxPrice: number;
  mspPrice: number; // Government Minimum Support Price
  change24h: number; // percentage change e.g. +3.5 or -1.8
  changeAmount: number; // e.g. +85 or -40
  trend: 'increasing' | 'decreasing' | 'stable';
  lastUpdated: string;
  demandLevel: 'Very High' | 'High' | 'Moderate' | 'Low';
  advisory: {
    recommendation: 'SELL_NOW' | 'HOLD' | 'WATCH_CLOSELY';
    headline: string;
    reasoning: string;
    projectedPeakDate: string;
    expectedGainLoss: string;
  };
  history7d: PriceHistoryPoint[];
  history30d: PriceHistoryPoint[];
}

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  flag: string;
  region: string;
}

export interface FarmLocation {
  id: string;
  name: string;
  district: string;
  state: string;
  region: 'North' | 'Central' | 'West' | 'East' | 'South' | 'North-East';
  lat: number;
  lng: number;
  climateZone: string;
  soilType: string;
  majorCrops: string[];
  weatherTemp: number;
  weatherCondition: string;
  humidity: number;
  rainfallProbability: number;
  mandiBenchmark: string;
  ndviAverage: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  avatarUrl: string;
  farmLocation: string;
  farmSizeAcres: number;
  primaryCrops: string[];
  preferredLanguage: LanguageCode;
  memberSince?: string;
}

export interface CropDiagnosisData {
  diseaseName: string;
  scientificName?: string;
  category?: 'Fungal' | 'Bacterial' | 'Viral' | 'Pest' | 'Nutritional' | 'Environmental' | 'Healthy';
  confidence: number;
  severity: 'low' | 'moderate' | 'severe' | 'critical' | 'healthy';
  summary: string;
  visualSymptoms: string[];
  likelyCauses: string[];
  treatments: {
    immediate: string[];
    organic: string[];
    chemical: string[];
  };
  prevention: string[];
  farmImpactRisk?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  imageUrl?: string;
  diagnosisData?: CropDiagnosisData;
}

export interface SampleCropImage {
  id: string;
  title: string;
  crop: string;
  disease: string;
  imageUrl: string;
  symptoms: string;
}

export interface Sector {
  id: string;
  name: string;
  crop: string;
  ndvi: number;
  moisture: number;
  temp: number;
  status: 'Optimal' | 'Warning' | 'Action Required';
  color: string;
  areaAcres: number;
  description: string;
}

export interface ZoneStatus {
  id: string;
  name: string;
  moistureLevel: number;
  valveStatus: 'Open' | 'Closed' | 'Closed (Low)' | 'Watering';
  lastWatered: string;
  autoSchedule: boolean;
}

export interface ActivityItem {
  id: string;
  type: 'irrigation' | 'sensor' | 'alert' | 'user';
  title: string;
  timestamp: string;
  status?: string;
  statusType?: 'error' | 'warning' | 'info' | 'success';
}

export interface CommodityPrice {
  code: string;
  name: string;
  price: number;
  unit: string;
  change: number;
  bgColor: string;
  textColor: string;
}

export interface SoilAnalysisRow {
  zoneId: string;
  zoneName: string;
  nitrogen: { value: string; status: 'optimal' | 'low' | 'adequate' | 'marginal' };
  phosphorus: { value: string; status: 'optimal' | 'low' | 'adequate' | 'marginal' };
  potassium: { value: string; status: 'optimal' | 'low' | 'adequate' | 'marginal' };
  moisture: number;
  recommendation: string;
  hasAction?: boolean;
}

export interface AnomalyItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  severity: 'critical' | 'warning' | 'info';
  status: 'active' | 'resolved' | 'investigating';
  affectedComponent: string;
}

export interface MaintenanceLog {
  id: string;
  title: string;
  technician: string;
  timestamp: string;
  type: 'Hardware' | 'Routine' | 'Firmware' | 'Inspection';
  details: string;
}
