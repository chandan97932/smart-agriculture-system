import React, { useState } from 'react';
import { ActivityItem, FarmLocation, Sector } from '../types';

interface DashboardViewProps {
  sectors: Sector[];
  activities: ActivityItem[];
  currentLocation: FarmLocation;
  onSelectSector: (sector: Sector) => void;
  onScheduleAction: () => void;
  onOpenExport: () => void;
  onNavigateToTab: (tab: 'irrigation' | 'analytics' | 'alerts' | 'crop-doctor') => void;
  onOpenWeatherModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  sectors,
  activities,
  currentLocation,
  onSelectSector,
  onScheduleAction,
  onOpenExport,
  onNavigateToTab,
  onOpenWeatherModal,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [filterLayer, setFilterLayer] = useState<'ndvi' | 'moisture' | 'temperature'>('ndvi');
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [dateFilter, setDateFilter] = useState<'Today' | 'Yesterday' | '7 Days'>('Today');

  const visibleActivities = showAllActivities ? activities : activities.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Location & Microclimate Quick Banner */}
      <div className="bg-gradient-to-r from-[#154212]/10 via-[#eff4ff] to-[#dce9ff]/60 border border-[#c2c9bb] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#154212] text-white flex items-center justify-center shadow-xs shrink-0">
            <span className="material-symbols-outlined text-[22px]">location_on</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[16px] font-bold text-[#0b1c30]">{currentLocation.name}</h3>
              <span className="px-2 py-0.5 rounded-full bg-[#154212]/15 text-[#154212] text-[10.5px] font-mono font-bold">
                {currentLocation.region} • {currentLocation.climateZone}
              </span>
            </div>
            <p className="text-[12px] text-[#42493e]">
              Soil: <strong className="text-[#0b1c30]">{currentLocation.soilType}</strong> • Major Crops:{' '}
              <span className="text-[#154212] font-semibold">{currentLocation.majorCrops.join(', ')}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
          <div className="text-right hidden sm:block">
            <div className="flex items-center gap-1.5 justify-end">
              <span className="text-[14px] font-bold text-[#154212]">{currentLocation.weatherTemp}°C</span>
              <span className="text-[12px] text-[#42493e]">({currentLocation.weatherCondition})</span>
            </div>
            <span className="text-[11px] text-[#72796e] font-mono">
              Mandi: {currentLocation.mandiBenchmark.split('(')[0]}
            </span>
          </div>
          <button
            onClick={onOpenWeatherModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#dce9ff] border border-[#154212]/40 text-[#154212] rounded-xl text-[12px] font-medium transition-colors shadow-2xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">radar</span>
            <span>Radar & Forecast</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#0b1c30] leading-tight">
            Overview
          </h2>
          <p className="text-[14px] text-[#42493e] mt-1">
            Global farm health status and active insights for today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              id="btn-date-filter-overview"
              onClick={() =>
                setDateFilter((prev) =>
                  prev === 'Today' ? 'Yesterday' : prev === 'Yesterday' ? '7 Days' : 'Today'
                )
              }
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#c2c9bb] rounded-lg text-[14px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] transition-colors bg-white shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-[#42493e]">
                calendar_today
              </span>
              <span>{dateFilter}</span>
            </button>
          </div>
          <button
            id="btn-export-overview"
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#154212] text-[#154212] rounded-lg text-[14px] font-medium hover:bg-[#2d5a27] hover:text-white transition-colors bg-white shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Seasonal Mandi Spot Prices & Trend Alert Widget */}
      <div className="bg-white rounded-2xl border border-[#c2c9bb] p-4.5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#c2c9bb]/60 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[16px]">
              ₹
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[16px] font-bold text-[#0b1c30]">
                  Seasonal Mandi Spot Rates &amp; Trends ({currentLocation.district})
                </h3>
                <span className="px-2 py-0.2 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold border border-emerald-200">
                  e-NAM Synced
                </span>
              </div>
              <p className="text-[11.5px] text-[#72796e]">
                Live benchmark rates from <strong>{currentLocation.mandiBenchmark}</strong>. Updated continuously for farmer selling decisions.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab && onNavigateToTab('mandi-prices')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#154212] hover:bg-[#2d5a27] text-white text-[12px] font-semibold rounded-xl transition-all shadow-2xs self-start sm:self-auto cursor-pointer"
          >
            <span>Interactive Price Graphs &amp; Calculator</span>
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
          </button>
        </div>

        {/* Quick Horizontal Scrollable Seasonal Crop Prices */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-3.5">
          <div
            onClick={() => onNavigateToTab && onNavigateToTab('mandi-prices')}
            className="p-3 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 hover:border-emerald-500 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[11px] text-[#72796e]">
              <span className="font-semibold text-[#0b1c30]">🌾 Sharbati Wheat</span>
              <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border">Rabi</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[18px] font-black text-[#154212]">₹2,840</span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                +3.2% 📈
              </span>
            </div>
            <p className="text-[10.5px] text-[#72796e] mt-1 flex items-center justify-between">
              <span>Mandi: Khanna</span>
              <span className="text-emerald-700 font-semibold">Hold ⏳</span>
            </p>
          </div>

          <div
            onClick={() => onNavigateToTab && onNavigateToTab('mandi-prices')}
            className="p-3 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 hover:border-rose-500 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[11px] text-[#72796e]">
              <span className="font-semibold text-[#0b1c30]">🍚 Basmati Paddy</span>
              <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border">Kharif</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[18px] font-black text-[#0b1c30]">₹3,820</span>
              <span className="text-[11px] font-bold text-rose-700 bg-rose-100 px-1.5 py-0.2 rounded">
                -1.8% 📉
              </span>
            </div>
            <p className="text-[10.5px] text-[#72796e] mt-1 flex items-center justify-between">
              <span>Mandi: Karnal</span>
              <span className="text-rose-700 font-semibold">Sell Now ⚡</span>
            </p>
          </div>

          <div
            onClick={() => onNavigateToTab && onNavigateToTab('mandi-prices')}
            className="p-3 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 hover:border-emerald-500 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[11px] text-[#72796e]">
              <span className="font-semibold text-[#0b1c30]">🧅 Red Onion</span>
              <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border">Subzi</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[18px] font-black text-[#154212]">₹2,450</span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                +5.8% 📈
              </span>
            </div>
            <p className="text-[10.5px] text-[#72796e] mt-1 flex items-center justify-between">
              <span>Mandi: Lasalgaon</span>
              <span className="text-emerald-700 font-semibold">Sell Peak ⚡</span>
            </p>
          </div>

          <div
            onClick={() => onNavigateToTab && onNavigateToTab('mandi-prices')}
            className="p-3 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 hover:border-emerald-500 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[11px] text-[#72796e]">
              <span className="font-semibold text-[#0b1c30]">🌼 Yellow Mustard</span>
              <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border">Rabi</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[18px] font-black text-[#154212]">₹5,640</span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                +2.1% 📈
              </span>
            </div>
            <p className="text-[10.5px] text-[#72796e] mt-1 flex items-center justify-between">
              <span>Mandi: Ganganagar</span>
              <span className="text-amber-700 font-semibold">Hold ⏳</span>
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards (Bento style row with Minimum Safe Thresholds & Farmer Health Signals) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Soil Moisture */}
        <div
          onClick={() => onNavigateToTab('irrigation')}
          className="bg-white rounded-2xl p-5 card-shadow border border-[#c2c9bb] relative overflow-hidden group cursor-pointer hover:border-[#154212] transition-all"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#eff4ff] rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div>
              <span className="text-[11.5px] font-mono font-bold text-[#72796e] uppercase tracking-wider block">
                Avg Soil Moisture (मिट्टी की नमी)
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-[40px] font-black text-[#0b1c30] leading-none">
                  34%
                </span>
                <span className="text-[12px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  🟡 Moderate (मध्यम)
                </span>
              </div>
            </div>
            <div className="p-3 bg-[#eff4ff] rounded-2xl text-[#00538d] shadow-2xs">
              <span
                className="material-symbols-outlined text-[26px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                water_drop
              </span>
            </div>
          </div>

          {/* Visual Moisture Gauge Bar */}
          <div className="mt-3 relative z-10">
            <div className="flex justify-between text-[10.5px] font-mono text-[#72796e] mb-1">
              <span>Dry (&lt;20%)</span>
              <span className="font-bold text-[#154212]">Ideal (35%-48%)</span>
              <span>Wet (&gt;65%)</span>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex relative">
              <div className="w-[20%] bg-rose-400 opacity-60" title="Critical Dry" />
              <div className="w-[15%] bg-amber-400 opacity-70" title="Low / Due" />
              <div className="w-[30%] bg-emerald-500" title="Optimal Range" />
              <div className="w-[35%] bg-blue-400 opacity-60" title="Saturated" />
              
              {/* Needle Indicator for 34% */}
              <div
                className="absolute top-0 bottom-0 w-1.5 bg-[#0b1c30] rounded-full shadow-md transform -translate-x-1/2"
                style={{ left: '34%' }}
                title="Current: 34%"
              />
            </div>
          </div>

          {/* Safe Range & Farmer Signal */}
          <div className="mt-3 pt-2.5 border-t border-[#c2c9bb]/60 space-y-1.5 text-[11.5px] relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">न्यूनतम सुरक्षित स्तर (Min Safe):</span>
              <strong className="text-[#0b1c30] font-mono">≥ 28% (कम से कम)</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">आदर्श लक्ष्य (Target Range):</span>
              <strong className="text-[#154212] font-mono">35% - 48%</strong>
            </div>
            <div className="p-1.5 bg-amber-50 rounded-lg text-[11px] text-amber-900 border border-amber-200 flex items-center gap-1.5 mt-1 font-medium">
              <span className="material-symbols-outlined text-[15px] text-amber-700 shrink-0">info</span>
              <span>नमी सही स्तर से थोड़ी कम है; <strong>4 घंटे में सिंचाई अनुशंसित</strong>।</span>
            </div>
          </div>
        </div>

        {/* Card 2: Temperature */}
        <div
          onClick={() => onNavigateToTab('alerts')}
          className="bg-white rounded-2xl p-5 card-shadow border border-[#c2c9bb] relative overflow-hidden group cursor-pointer hover:border-[#154212] transition-all"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#ffdad6] rounded-full opacity-35 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div>
              <span className="text-[11.5px] font-mono font-bold text-[#72796e] uppercase tracking-wider block">
                Ambient Temp (हवा का तापमान)
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-[40px] font-black text-[#0b1c30] leading-none">
                  28°C
                </span>
                <span className="text-[12px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  🟢 Optimal (अनुकूल)
                </span>
              </div>
            </div>
            <div className="p-3 bg-[#ffdad6] rounded-2xl text-[#ba1a1a] shadow-2xs">
              <span
                className="material-symbols-outlined text-[26px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                thermostat
              </span>
            </div>
          </div>

          {/* Visual Temp Gauge Bar */}
          <div className="mt-3 relative z-10">
            <div className="flex justify-between text-[10.5px] font-mono text-[#72796e] mb-1">
              <span>Cold (&lt;15°C)</span>
              <span className="font-bold text-emerald-700">Ideal (20°C-32°C)</span>
              <span>Heat (&gt;36°C)</span>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex relative">
              <div className="w-[20%] bg-blue-300" title="Cold Shock" />
              <div className="w-[50%] bg-emerald-500" title="Safe Photosynthesis Range" />
              <div className="w-[15%] bg-amber-400" title="Warm" />
              <div className="w-[15%] bg-rose-500" title="Heat Stress" />
              
              {/* Needle Indicator for 28°C (around 55% position) */}
              <div
                className="absolute top-0 bottom-0 w-1.5 bg-[#0b1c30] rounded-full shadow-md transform -translate-x-1/2"
                style={{ left: '55%' }}
                title="Current: 28°C"
              />
            </div>
          </div>

          {/* Safe Range & Farmer Signal */}
          <div className="mt-3 pt-2.5 border-t border-[#c2c9bb]/60 space-y-1.5 text-[11.5px] relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">फसल विकास सीमा (Safe Range):</span>
              <strong className="text-[#0b1c30] font-mono">20°C – 32°C</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">स्प्रे व परागण विंडो:</span>
              <strong className="text-[#006e1c] font-semibold">सर्वोत्तम समय (Perfect)</strong>
            </div>
            <div className="p-1.5 bg-emerald-50 rounded-lg text-[11px] text-emerald-900 border border-emerald-200 flex items-center gap-1.5 mt-1 font-medium">
              <span className="material-symbols-outlined text-[15px] text-emerald-700 shrink-0">check_circle</span>
              <span>मौसम शांत है; <strong>कीटनाशक/उर्वरक छिड़काव के लिए आदर्श समय</strong>।</span>
            </div>
          </div>
        </div>

        {/* Card 3: NDVI Index */}
        <div
          onClick={() => onNavigateToTab('analytics')}
          className="bg-white rounded-2xl p-5 card-shadow border border-[#c2c9bb] relative overflow-hidden group cursor-pointer hover:border-[#154212] transition-all"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#91f78e] rounded-full opacity-40 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div>
              <span className="text-[11.5px] font-mono font-bold text-[#72796e] uppercase tracking-wider block">
                Avg NDVI (फसल हरापन व सघनता)
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-[40px] font-black text-[#0b1c30] leading-none">
                  0.72
                </span>
                <span className="text-[12px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  🟢 Healthy (स्वस्थ)
                </span>
              </div>
            </div>
            <div className="p-3 bg-[#91f78e]/60 rounded-2xl text-[#00731e] shadow-2xs">
              <span
                className="material-symbols-outlined text-[26px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                eco
              </span>
            </div>
          </div>

          {/* Visual NDVI Gauge Bar */}
          <div className="mt-3 relative z-10">
            <div className="flex justify-between text-[10.5px] font-mono text-[#72796e] mb-1">
              <span>Poor (&lt;0.45)</span>
              <span className="font-bold text-emerald-700">Healthy (0.70 - 0.88)</span>
              <span>Dense (0.90+)</span>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex relative">
              <div className="w-[30%] bg-rose-400 opacity-80" title="High Stress / Bare" />
              <div className="w-[25%] bg-amber-400" title="Moderate Growth" />
              <div className="w-[35%] bg-emerald-500" title="Dense Canopy" />
              <div className="w-[10%] bg-emerald-700" title="Very Dense" />
              
              {/* Needle Indicator for 0.72 */}
              <div
                className="absolute top-0 bottom-0 w-1.5 bg-[#0b1c30] rounded-full shadow-md transform -translate-x-1/2"
                style={{ left: '72%' }}
                title="Current: 0.72"
              />
            </div>
          </div>

          {/* Safe Range & Farmer Signal */}
          <div className="mt-3 pt-2.5 border-t border-[#c2c9bb]/60 space-y-1.5 text-[11.5px] relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">न्यूनतम स्वस्थ सीमा (Min Healthy):</span>
              <strong className="text-[#0b1c30] font-mono">≥ 0.65</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#42493e] font-medium">क्लोरोफिल व बायोमास स्तर:</span>
              <strong className="text-[#006e1c] font-semibold">92% कैनोपी कवर</strong>
            </div>
            <div className="p-1.5 bg-emerald-50 rounded-lg text-[11px] text-emerald-900 border border-emerald-200 flex items-center gap-1.5 mt-1 font-medium">
              <span className="material-symbols-outlined text-[15px] text-emerald-700 shrink-0">workspace_premium</span>
              <span>पौधों में क्लोरोफिल प्रचुर है; <strong>फसल की वृद्धि दर उत्कृष्ट है</strong>।</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Map & AI Insights (2 columns on large screens) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Interactive Sector Map Widget */}
          <div className="bg-white rounded-xl card-shadow border border-[#E2E8F0] flex flex-col overflow-hidden min-h-[460px]">
            <div className="px-6 py-4 border-b border-[#c2c9bb]/60 flex justify-between items-center bg-[#f8f9ff]">
              <h3 className="text-[20px] font-semibold text-[#0b1c30] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#154212]">map</span>
                <span>
                  Sector Map (
                  {filterLayer === 'ndvi'
                    ? 'NDVI Overlay'
                    : filterLayer === 'moisture'
                    ? 'Moisture Overlay'
                    : 'Thermal Overlay'}
                  )
                </span>
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  title="Zoom In"
                  onClick={() => setZoomLevel((prev) => Math.min(prev + 0.15, 1.6))}
                  className="p-1.5 hover:bg-[#eff4ff] rounded text-[#42493e] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">zoom_in</span>
                </button>
                <button
                  title="Zoom Out"
                  onClick={() => setZoomLevel((prev) => Math.max(prev - 0.15, 0.85))}
                  className="p-1.5 hover:bg-[#eff4ff] rounded text-[#42493e] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">zoom_out</span>
                </button>
                <button
                  title="Toggle Layer"
                  onClick={() =>
                    setFilterLayer((prev) =>
                      prev === 'ndvi' ? 'moisture' : prev === 'moisture' ? 'temperature' : 'ndvi'
                    )
                  }
                  className="p-1.5 hover:bg-[#eff4ff] rounded text-[#42493e] transition-colors flex items-center gap-1 text-[12px] font-mono px-2"
                >
                  <span className="material-symbols-outlined text-[20px]">filter_list</span>
                  <span className="capitalize">{filterLayer}</span>
                </button>
              </div>
            </div>

            {/* Map Container Canvas */}
            <div className="flex-1 relative bg-[#d3e4fe]/50 overflow-hidden min-h-[360px] select-none">
              {/* Satellite Background Grid Pattern */}
              <div
                className="absolute inset-0 transition-transform duration-300 origin-center"
                style={{
                  transform: `scale(${zoomLevel})`,
                  backgroundImage: `
                    radial-gradient(circle at 50% 50%, rgba(200, 220, 240, 0.4) 0%, rgba(180, 205, 235, 0.6) 100%),
                    linear-gradient(to right, rgba(11, 28, 48, 0.05) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(11, 28, 48, 0.05) 1px, transparent 1px)
                  `,
                  backgroundSize: '100% 100%, 32px 32px, 32px 32px',
                }}
              >
                {/* Visual Field Boundary Outlines / Farm Parcels */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                  <path
                    d="M 50 80 L 320 60 L 340 220 L 60 250 Z"
                    fill="none"
                    stroke="#154212"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 370 70 L 620 90 L 600 320 L 360 300 Z"
                    fill="none"
                    stroke="#ff9800"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Sector 1 (Healthy Green) */}
                <div
                  id="map-sector-1"
                  onClick={() => onSelectSector(sectors[0])}
                  className="absolute top-[22%] left-[22%] w-36 h-28 border-2 border-[#006e1c] bg-[#006e1c]/25 rounded-md cursor-pointer hover:bg-[#006e1c]/45 transition-all group shadow-sm flex items-center justify-center"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[12px] font-mono text-[#0b1c30] rounded p-1 shadow-md">
                    <span className="font-semibold text-[#006e1c]">Sector 1: 0.81</span>
                    <span className="text-[10px] text-gray-600">Wheat (Optimal)</span>
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-[#006e1c] group-hover:opacity-0 bg-white/80 px-1.5 py-0.5 rounded">
                    Sec 1 (0.81)
                  </div>
                </div>

                {/* Sector 4 (Amber Warning / Deficient) */}
                <div
                  id="map-sector-4"
                  onClick={() => onSelectSector(sectors[3] || sectors[0])}
                  className="absolute bottom-[28%] right-[22%] w-44 h-36 border-2 border-[#ff9800] bg-[#ff9800]/25 rounded-md cursor-pointer hover:bg-[#ff9800]/45 transition-all group shadow-sm flex items-center justify-center animate-pulse"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[12px] font-mono text-[#0b1c30] rounded p-1 shadow-md">
                    <span className="font-semibold text-[#d97706]">Sector 4: 0.45</span>
                    <span className="text-[10px] text-[#ba1a1a] font-medium">Low N Deficiency</span>
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-[#d97706] group-hover:opacity-0 bg-white/80 px-1.5 py-0.5 rounded">
                    Sec 4 (0.45 Low)
                  </div>
                </div>

                {/* Additional Field: Sector 2 & Greenhouse B */}
                <div
                  onClick={() => onSelectSector(sectors[1] || sectors[0])}
                  className="absolute top-[18%] right-[18%] w-32 h-24 border-2 border-[#3b6934] bg-[#3b6934]/20 rounded-md cursor-pointer hover:bg-[#3b6934]/40 transition-all group flex items-center justify-center"
                >
                  <div className="text-[11px] font-mono font-semibold text-[#154212] bg-white/80 px-1.5 py-0.5 rounded">
                    Sec 2 (0.76)
                  </div>
                </div>

                <div
                  onClick={() => onSelectSector(sectors[4] || sectors[0])}
                  className="absolute bottom-[16%] left-[16%] w-28 h-20 border-2 border-[#ba1a1a] bg-[#ba1a1a]/20 rounded-md cursor-pointer hover:bg-[#ba1a1a]/40 transition-all group flex items-center justify-center"
                >
                  <div className="text-[10px] font-mono font-semibold text-[#ba1a1a] bg-white/80 px-1.5 py-0.5 rounded">
                    GH-B (Temp Spike)
                  </div>
                </div>
              </div>

              {/* Map Controls & Legend Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-lg border border-[#c2c9bb]/60 shadow-sm flex items-center gap-3 text-[12px] font-mono">
                <span className="text-[#42493e] font-semibold">NDVI:</span>
                <div className="flex h-3 w-32 rounded-full overflow-hidden bg-gradient-to-r from-[#ba1a1a] via-[#ff9800] to-[#006e1c] shadow-inner"></div>
                <span className="text-[#42493e] font-semibold">High (1.0)</span>
              </div>
            </div>
          </div>

          {/* AI Insights Panel */}
          <div className="bg-white rounded-xl p-6 card-shadow border border-[#E2E8F0] border-l-4 border-l-[#2196F3] relative">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[#2196F3] text-[24px]">
                auto_awesome
              </span>
              <h3 className="text-[20px] font-semibold text-[#0b1c30]">AI Insights</h3>
            </div>
            <div className="space-y-4">
              <p className="text-[16px] text-[#42493e] leading-relaxed">
                Analysis indicates{' '}
                <strong className="text-[#0b1c30] font-semibold">Sector 4</strong> is showing a
                significant drop in NDVI (currently 0.45). Current soil moisture is optimal,
                suggesting nutrient deficiency.
              </p>

              <div className="bg-[#f8f9ff] p-4 rounded-xl border border-[#c2c9bb]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="bg-[#2196F3]/10 p-2.5 rounded-full text-[#2196F3] shrink-0">
                    <span className="material-symbols-outlined text-[20px]">science</span>
                  </div>
                  <div>
                    <div className="text-[14px] font-mono font-semibold text-[#0b1c30]">
                      Recommendation
                    </div>
                    <div className="text-[14px] text-[#42493e]">
                      Schedule nitrogen treatment for Sector 4 within 48h.
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    id="btn-consult-ai-doctor-dashboard"
                    onClick={() => onNavigateToTab('crop-doctor')}
                    className="bg-[#154212] text-white px-3.5 py-2.5 rounded-lg text-[13px] font-semibold hover:bg-[#2d5a27] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#94f990]">
                      psychology_alt
                    </span>
                    <span>AI Crop Doctor</span>
                  </button>
                  <button
                    id="btn-schedule-action-dashboard"
                    onClick={onScheduleAction}
                    className="bg-[#2196F3] text-white px-4 py-2.5 rounded-lg text-[14px] font-medium ai-glow hover:bg-[#1976D2] active:scale-[0.98] transition-all shadow-sm shrink-0 cursor-pointer text-center"
                  >
                    Schedule Action
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Activity Feed */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl h-full card-shadow border border-[#E2E8F0] flex flex-col">
            <div className="px-6 py-4 border-b border-[#c2c9bb]/60">
              <h3 className="text-[20px] font-semibold text-[#0b1c30]">Recent Activity</h3>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-6 relative">
              {/* Activity Timeline Line */}
              <div className="absolute left-[39px] top-6 bottom-6 w-px bg-[#c2c9bb]"></div>

              {visibleActivities.map((act) => {
                let icon = 'water_drop';
                let iconBg = 'bg-[#91f78e] text-[#00731e]';

                if (act.type === 'sensor') {
                  icon = 'sensors';
                  iconBg = 'bg-[#d3e4fe] text-[#00538d]';
                } else if (act.type === 'alert') {
                  icon = 'warning';
                  iconBg = 'bg-[#ffdad6] text-[#ba1a1a]';
                } else if (act.type === 'user') {
                  icon = 'person';
                  iconBg = 'bg-[#eff4ff] text-[#42493e]';
                }

                return (
                  <div key={act.id} className="flex gap-3.5 relative z-10">
                    <div
                      className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center shrink-0 ring-4 ring-white shadow-xs`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {icon}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] text-[#0b1c30] leading-snug">{act.title}</p>
                      <p className="text-[12px] font-mono text-[#72796e] mt-0.5">{act.timestamp}</p>
                      {act.status && (
                        <div className="mt-2 inline-block bg-[#ffdad6]/60 px-2.5 py-1 rounded text-[#93000a] text-[12px] font-mono font-medium border border-[#ffdad6]">
                          {act.status}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-[#c2c9bb]/60 text-center">
              <button
                id="btn-view-all-activity"
                onClick={() => setShowAllActivities(!showAllActivities)}
                className="text-[14px] font-medium text-[#154212] hover:text-[#2d5a27] transition-colors py-1 w-full cursor-pointer"
              >
                {showAllActivities ? 'Show Fewer' : 'View All Activity'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
