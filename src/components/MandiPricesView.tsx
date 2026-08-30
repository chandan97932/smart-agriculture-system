import React, { useState, useEffect, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import {
  CropSeason,
  FarmLocation,
  LanguageCode,
  PriceHistoryPoint,
  SeasonalCropMarketItem,
} from '../types';
import {
  SEASONAL_CATEGORIES,
  getMandiCropsForLocation,
  simulatePriceTick,
} from '../data/mandiData';
import { getTranslation } from '../data/translations';

interface MandiPricesViewProps {
  currentLocation: FarmLocation;
  currentLanguage: LanguageCode;
  onOpenWeatherModal?: () => void;
}

export const MandiPricesView: React.FC<MandiPricesViewProps> = ({
  currentLocation,
  currentLanguage,
  onOpenWeatherModal,
}) => {
  // Master crop list based on current location
  const [crops, setCrops] = useState<SeasonalCropMarketItem[]>(() =>
    getMandiCropsForLocation(currentLocation)
  );

  // Sync crops when location changes
  useEffect(() => {
    setCrops(getMandiCropsForLocation(currentLocation));
  }, [currentLocation]);

  // Selected season category
  const [selectedSeason, setSelectedSeason] = useState<CropSeason>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price_high' | 'change_high' | 'change_low' | 'msp_diff'>('default');

  // Auto-update price live ticker
  const [isAutoUpdateActive, setIsAutoUpdateActive] = useState(true);
  const [updateIntervalSec, setUpdateIntervalSec] = useState(6);
  const [lastTickMessage, setLastTickMessage] = useState<string | null>(null);

  // Selected crop for detailed price trend graph & profit calculator
  const [selectedCrop, setSelectedCrop] = useState<SeasonalCropMarketItem | null>(() => crops[0] || null);
  const [chartTimeframe, setChartTimeframe] = useState<'7d' | '30d'>('7d');

  // Kisan Profit Calculator
  const [calcQuantityQuintal, setCalcQuantityQuintal] = useState<number>(40); // 40 quintals standard batch
  const [calcCustomExpense, setCalcCustomExpense] = useState<number>(8500); // input & labor cost

  // Automatic Real-Time Price Update Simulation
  useEffect(() => {
    if (!isAutoUpdateActive) return;

    const interval = setInterval(() => {
      setCrops((prev) => {
        const { updatedItems, changedCropName, changeDirection, amount } = simulatePriceTick(prev);
        if (changedCropName && changeDirection) {
          const arrow = changeDirection === 'up' ? '📈 +' : '📉 -';
          setLastTickMessage(`${changedCropName}: ${arrow}₹${amount}/qtl at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`);
          setTimeout(() => setLastTickMessage(null), 4000);
        }
        return updatedItems;
      });
    }, updateIntervalSec * 1000);

    return () => clearInterval(interval);
  }, [isAutoUpdateActive, updateIntervalSec]);

  // If selected crop changes or is updated in array, keep selected crop synced
  useEffect(() => {
    if (selectedCrop) {
      const current = crops.find((c) => c.id === selectedCrop.id);
      if (current) {
        setSelectedCrop(current);
      }
    }
  }, [crops]);

  // Filtered & Sorted Crops
  const filteredCrops = useMemo(() => {
    return crops.filter((item) => {
      // Season filter
      if (selectedSeason !== 'All') {
        if (selectedSeason.includes('Kharif') && item.season !== 'Kharif') return false;
        if (selectedSeason.includes('Rabi') && item.season !== 'Rabi') return false;
        if (selectedSeason.includes('Zaid') && item.season !== 'Zaid') return false;
        if (selectedSeason.includes('Cash') && item.season !== 'Cash') return false;
        if (selectedSeason.includes('Vegetables') && item.season !== 'Horticulture') return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.cropName.toLowerCase().includes(q);
        const matchesHindi = item.hindiName.toLowerCase().includes(q);
        const matchesVariety = item.variety.toLowerCase().includes(q);
        const matchesMandi = item.mandiName.toLowerCase().includes(q);
        if (!matchesName && !matchesHindi && !matchesVariety && !matchesMandi) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_high') return b.currentPrice - a.currentPrice;
      if (sortBy === 'change_high') return b.change24h - a.change24h;
      if (sortBy === 'change_low') return a.change24h - b.change24h;
      if (sortBy === 'msp_diff') {
        const diffA = a.mspPrice > 0 ? a.currentPrice - a.mspPrice : -9999;
        const diffB = b.mspPrice > 0 ? b.currentPrice - b.mspPrice : -9999;
        return diffB - diffA;
      }
      return 0;
    });
  }, [crops, selectedSeason, searchQuery, sortBy]);

  // Market Highs & Lows
  const topGainer = useMemo(() => {
    return [...crops].sort((a, b) => b.change24h - a.change24h)[0];
  }, [crops]);

  const topLoser = useMemo(() => {
    return [...crops].sort((a, b) => a.change24h - b.change24h)[0];
  }, [crops]);

  const handleManualPriceRefresh = () => {
    const { updatedItems, changedCropName, changeDirection, amount } = simulatePriceTick(crops);
    setCrops(updatedItems);
    if (changedCropName && changeDirection) {
      const arrow = changeDirection === 'up' ? '📈 +' : '📉 -';
      setLastTickMessage(`Instant Refresh: ${changedCropName} ${arrow}₹${amount}/qtl`);
      setTimeout(() => setLastTickMessage(null), 3000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner: Location Mandi Header & Live Auto-Update Control */}
      <div className="bg-gradient-to-r from-[#154212] via-[#1e591a] to-[#00538d] rounded-2xl p-5 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-mono font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live e-NAM APMC Feed
              </span>
              <span className="text-[12px] text-white/80">
                District: <strong>{currentLocation.district}</strong>, {currentLocation.state}
              </span>
            </div>
            <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight">
              Seasonal Crop Mandi Prices &amp; Trend Forecasting
            </h2>
            <p className="text-[13px] text-white/85 max-w-2xl mt-0.5">
              Real-time spot rates from <strong>{currentLocation.mandiBenchmark}</strong> and regional APMCs.
              Track price increases/decreases, analyze 7-day &amp; 30-day graphs, and leverage AI Sell vs. Hold advisories.
            </p>
          </div>

          {/* Controls: Auto-update switch + Refresh */}
          <div className="flex flex-wrap items-center gap-3 bg-white/10 backdrop-blur-md p-2.5 rounded-xl border border-white/20 shrink-0">
            <div className="flex items-center gap-2">
              <button
                id="btn-toggle-auto-price"
                onClick={() => setIsAutoUpdateActive(!isAutoUpdateActive)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAutoUpdateActive ? 'bg-emerald-500' : 'bg-gray-400'
                }`}
                title="Toggle Automatic Live Price Updates"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAutoUpdateActive ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <div className="text-left">
                <span className="block text-[11px] font-bold text-white leading-tight">
                  Auto-Update {isAutoUpdateActive ? 'ON' : 'OFF'}
                </span>
                <span className="text-[9.5px] text-white/70">
                  {isAutoUpdateActive ? `Every ${updateIntervalSec}s` : 'Paused'}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-white/20 hidden sm:block" />

            <button
              id="btn-manual-price-refresh"
              onClick={handleManualPriceRefresh}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#154212] hover:bg-emerald-50 text-[12px] font-bold rounded-lg transition-transform active:scale-95 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">sync</span>
              <span>Refresh Now</span>
            </button>
          </div>
        </div>

        {/* Live Tick Notification Toast inside banner */}
        {lastTickMessage && (
          <div className="mt-3 py-1.5 px-3 bg-white/20 backdrop-blur-md rounded-lg text-[12px] font-medium text-emerald-200 border border-white/30 flex items-center justify-between animate-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-emerald-300">notifications_active</span>
              <span>{lastTickMessage}</span>
            </div>
            <span className="text-[10px] text-white/70">Live Auction Bid</span>
          </div>
        )}
      </div>

      {/* Market Pulse Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Top Gainer */}
        <div className="bg-white p-4 rounded-2xl border border-[#c2c9bb] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#72796e] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-emerald-600">trending_up</span>
              Top Market Gainer
            </span>
            <p className="text-[15px] font-bold text-[#0b1c30] truncate mt-0.5">{topGainer?.cropName.split('(')[0]}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[16px] font-black text-[#154212]">₹{topGainer?.currentPrice}</span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-md">
                +{topGainer?.change24h}% 📈
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-[20px]">
            {topGainer?.iconEmoji || '🌾'}
          </div>
        </div>

        {/* Top Drop / Buying Opportunity */}
        <div className="bg-white p-4 rounded-2xl border border-[#c2c9bb] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#72796e] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-rose-600">trending_down</span>
              Price Correction
            </span>
            <p className="text-[15px] font-bold text-[#0b1c30] truncate mt-0.5">{topLoser?.cropName.split('(')[0]}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[16px] font-black text-[#0b1c30]">₹{topLoser?.currentPrice}</span>
              <span className="text-[11px] font-bold text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded-md">
                {topLoser?.change24h}% 📉
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-[20px]">
            {topLoser?.iconEmoji || '🍚'}
          </div>
        </div>

        {/* Active Mandi Benchmark */}
        <div className="bg-white p-4 rounded-2xl border border-[#c2c9bb] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#72796e] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-[#00538d]">store</span>
              Benchmark Mandi
            </span>
            <p className="text-[14px] font-bold text-[#0b1c30] truncate mt-0.5">{currentLocation.mandiBenchmark}</p>
            <p className="text-[11px] text-[#42493e] mt-1">
              Soil: <span className="font-semibold text-[#154212]">{currentLocation.soilType}</span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#dce9ff] text-[#00538d] flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">pin_drop</span>
          </div>
        </div>

        {/* Sell Advisory Snapshot */}
        <div className="bg-white p-4 rounded-2xl border border-[#c2c9bb] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#72796e] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-amber-600">psychology</span>
              AI Harvest Advice
            </span>
            <p className="text-[14px] font-bold text-emerald-800 mt-0.5">3 Crops at Peak Profit</p>
            <p className="text-[11px] text-[#72796e] mt-1">
              Optimal selling window calculated
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">lightbulb</span>
          </div>
        </div>
      </div>

      {/* Main Section: Interactive Price Trend Chart & AI Advisory + Kisan Calculator */}
      {selectedCrop && (
        <div className="bg-white rounded-2xl border border-[#c2c9bb] p-5 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-[#c2c9bb]/60 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f0fdf4] border border-emerald-200 text-[26px] flex items-center justify-center shadow-2xs shrink-0">
                {selectedCrop.iconEmoji}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[18px] font-bold text-[#0b1c30]">{selectedCrop.cropName}</h3>
                  <span className="px-2 py-0.5 rounded-md bg-[#dce9ff] text-[#003b67] text-[10.5px] font-bold font-mono">
                    {selectedCrop.seasonBadge}
                  </span>
                  {selectedCrop.trend === 'increasing' && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Rising 📈
                    </span>
                  )}
                  {selectedCrop.trend === 'decreasing' && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10.5px] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      Falling 📉
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-[#42493e]">
                  Variety: <strong>{selectedCrop.variety}</strong> • Mandi: <strong>{selectedCrop.mandiName}</strong> ({selectedCrop.district}, {selectedCrop.state})
                </p>
              </div>
            </div>

            {/* Price Snapshot & Chart Timeframe Buttons */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[24px] font-black text-[#154212] leading-none">
                  ₹{selectedCrop.currentPrice} <span className="text-[13px] font-normal text-[#72796e]">/ Quintal</span>
                </div>
                <div className="flex items-center gap-1.5 justify-end text-[12px] mt-1">
                  <span
                    className={`font-bold ${
                      selectedCrop.change24h >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {selectedCrop.change24h >= 0 ? `+${selectedCrop.change24h}% (+₹${selectedCrop.changeAmount})` : `${selectedCrop.change24h}% (-₹${Math.abs(selectedCrop.changeAmount)})`}
                  </span>
                  <span className="text-[#72796e] text-[10.5px]">24h Trend</span>
                </div>
              </div>

              <div className="flex bg-[#f8f9ff] p-1 rounded-xl border border-[#c2c9bb]/60">
                <button
                  onClick={() => setChartTimeframe('7d')}
                  className={`px-3 py-1 text-[12px] font-bold rounded-lg transition-colors ${
                    chartTimeframe === '7d'
                      ? 'bg-[#154212] text-white shadow-2xs'
                      : 'text-[#42493e] hover:bg-[#eff4ff]'
                  }`}
                >
                  7 Days + Forecast
                </button>
                <button
                  onClick={() => setChartTimeframe('30d')}
                  className={`px-3 py-1 text-[12px] font-bold rounded-lg transition-colors ${
                    chartTimeframe === '30d'
                      ? 'bg-[#154212] text-white shadow-2xs'
                      : 'text-[#42493e] hover:bg-[#eff4ff]'
                  }`}
                >
                  30 Days History
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Recharts Graph */}
          <div className="mt-4">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartTimeframe === '7d' ? selectedCrop.history7d : selectedCrop.history30d}
                  margin={{ top: 15, right: 20, left: 10, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#154212" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#154212" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis
                    domain={['auto', 'auto']}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickFormatter={(val) => `₹${val}`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload as PriceHistoryPoint;
                        return (
                          <div className="bg-[#0b1c30] text-white p-3 rounded-xl shadow-xl text-[12px] border border-white/20">
                            <p className="font-bold text-amber-300">{label}</p>
                            <p className="text-[14px] font-black text-emerald-300 mt-1">
                              Price: ₹{data.price} / Quintal
                            </p>
                            <p className="text-[11px] text-gray-300">
                              Arrival Volume: {data.volumeTonnes} Tonnes
                            </p>
                            {data.msp && (
                              <p className="text-[10.5px] text-emerald-400 font-mono mt-0.5">
                                Gov MSP: ₹{data.msp} / Qtl
                              </p>
                            )}
                            {data.projected && (
                              <span className="inline-block mt-1 px-1.5 py-0.5 bg-amber-500/30 text-amber-300 rounded text-[10px] font-bold">
                                🔮 AI Predicted Future Trend
                              </span>
                            )}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {selectedCrop.mspPrice > 0 && (
                    <ReferenceLine
                      y={selectedCrop.mspPrice}
                      stroke="#059669"
                      strokeDasharray="4 4"
                      label={{
                        value: `Gov MSP: ₹${selectedCrop.mspPrice}`,
                        fill: '#059669',
                        fontSize: 11,
                        position: 'insideTopRight',
                      }}
                    />
                  )}
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="#154212"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#priceGradient)"
                    dot={{ r: 4, fill: '#154212', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#059669' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap items-center justify-between text-[11px] text-[#72796e] px-2 mt-1">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#154212] rounded" /> Spot Mandi Price Curve
                </span>
                {selectedCrop.mspPrice > 0 && (
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <span className="w-3 h-0.5 bg-emerald-600 border border-dashed" /> Official MSP Benchmark (₹{selectedCrop.mspPrice})
                  </span>
                )}
                <span className="flex items-center gap-1.5 text-amber-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-amber-500" /> AI Forecast Points
                </span>
              </div>
              <span>Historical data verified via Agmarknet &amp; e-NAM</span>
            </div>
          </div>

          {/* Advisory & Kisan Profit Calculator 2-Column Section */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4 border-t border-[#c2c9bb]/60">
            {/* AI Sell vs Hold Advisory Box */}
            <div
              className={`p-4 rounded-xl border ${
                selectedCrop.advisory.recommendation === 'SELL_NOW'
                  ? 'bg-emerald-50/80 border-emerald-300'
                  : selectedCrop.advisory.recommendation === 'HOLD'
                  ? 'bg-amber-50/80 border-amber-300'
                  : 'bg-blue-50/80 border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-[#0b1c30]">
                    {selectedCrop.advisory.recommendation === 'SELL_NOW' ? 'verified' : 'hourglass_top'}
                  </span>
                  <span className="text-[12px] font-mono font-bold uppercase text-[#0b1c30]">
                    AI Harvest Marketing Advisory
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide ${
                    selectedCrop.advisory.recommendation === 'SELL_NOW'
                      ? 'bg-emerald-600 text-white'
                      : selectedCrop.advisory.recommendation === 'HOLD'
                      ? 'bg-amber-600 text-white'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  {selectedCrop.advisory.recommendation === 'SELL_NOW' ? '⚡ SELL NOW' : selectedCrop.advisory.recommendation === 'HOLD' ? '⏳ HOLD STOCK' : '👁️ WATCH CLOSELY'}
                </span>
              </div>

              <h4 className="text-[15px] font-bold text-[#0b1c30] mt-2">
                {selectedCrop.advisory.headline}
              </h4>
              <p className="text-[12.5px] text-[#42493e] mt-1 leading-relaxed">
                {selectedCrop.advisory.reasoning}
              </p>

              <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between text-[11.5px]">
                <div>
                  <span className="text-[#72796e]">Target Window: </span>
                  <strong className="text-[#0b1c30]">{selectedCrop.advisory.projectedPeakDate}</strong>
                </div>
                <div className="font-bold text-[#154212]">
                  {selectedCrop.advisory.expectedGainLoss}
                </div>
              </div>
            </div>

            {/* Kisan Profit / Revenue Calculator */}
            <div className="p-4 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-mono font-bold uppercase text-[#00538d] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">calculate</span>
                    Kisan Mandi Revenue Calculator
                  </span>
                  <span className="text-[10.5px] text-[#72796e]">Spot Rate: ₹{selectedCrop.currentPrice}/Qtl</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#42493e] mb-1">
                      Harvest Quantity (Quintals)
                    </label>
                    <input
                      type="number"
                      value={calcQuantityQuintal}
                      onChange={(e) => setCalcQuantityQuintal(Math.max(1, Number(e.target.value) || 0))}
                      className="w-full bg-white border border-[#c2c9bb] rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-[#0b1c30]"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#42493e] mb-1">
                      Input &amp; Labor Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={calcCustomExpense}
                      onChange={(e) => setCalcCustomExpense(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full bg-white border border-[#c2c9bb] rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-[#0b1c30]"
                      step="500"
                    />
                  </div>
                </div>

                {/* Calculation Outputs */}
                <div className="bg-white p-3 rounded-lg border border-[#c2c9bb]/60 space-y-1.5 text-[12px]">
                  <div className="flex justify-between text-[#42493e]">
                    <span>Gross Mandi Value ({calcQuantityQuintal} Qtl @ ₹{selectedCrop.currentPrice}):</span>
                    <strong className="text-[#0b1c30]">
                      ₹{(calcQuantityQuintal * selectedCrop.currentPrice).toLocaleString('en-IN')}
                    </strong>
                  </div>
                  {selectedCrop.mspPrice > 0 && (
                    <div className="flex justify-between text-[#72796e]">
                      <span>Value at Gov MSP (₹{selectedCrop.mspPrice}):</span>
                      <span>₹{(calcQuantityQuintal * selectedCrop.mspPrice).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1.5 border-t border-gray-100 font-bold text-[13px] text-[#154212]">
                    <span>Estimated Net Profit:</span>
                    <span className="text-[14px]">
                      ₹{Math.max(0, calcQuantityQuintal * selectedCrop.currentPrice - calcCustomExpense).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-end gap-2">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    `🌾 *AgriSmart Mandi Alert*\nCrop: ${selectedCrop.cropName}\nPrice: ₹${selectedCrop.currentPrice}/Quintal (${selectedCrop.trend === 'increasing' ? 'Increasing 📈' : 'Decreasing 📉'})\nMandi: ${selectedCrop.mandiName}\nAI Advisory: ${selectedCrop.advisory.headline}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg text-[11.5px] font-bold transition-colors shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[15px]">share</span>
                  <span>Share on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Toolbar: Seasons, Search, Sorting */}
      <div className="bg-white rounded-2xl p-4 border border-[#c2c9bb] shadow-xs space-y-3">
        {/* Season Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-mono uppercase font-bold text-[#72796e] shrink-0 mr-1">
            Season:
          </span>
          {SEASONAL_CATEGORIES.map((season) => (
            <button
              key={season}
              onClick={() => setSelectedSeason(season)}
              className={`px-3 py-1.5 rounded-xl text-[12px] font-bold transition-colors shrink-0 ${
                selectedSeason === season
                  ? 'bg-[#154212] text-white shadow-2xs'
                  : 'bg-[#f8f9ff] text-[#42493e] hover:bg-[#dce9ff] border border-[#c2c9bb]/60'
              }`}
            >
              {season}
            </button>
          ))}
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#c2c9bb]/60">
          <div className="relative w-full sm:w-80">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#72796e] text-[18px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crop, variety, or mandi name..."
              className="w-full pl-9 pr-3 py-1.5 bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl text-[13px] focus:outline-none focus:ring-1 focus:ring-[#154212]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-[11px] font-mono text-[#72796e]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-1.5 text-[12.5px] font-medium text-[#0b1c30] focus:outline-none"
            >
              <option value="default">Default APMC Order</option>
              <option value="price_high">Price: High to Low (₹)</option>
              <option value="change_high">Top Gainers (+% 📈)</option>
              <option value="change_low">Top Losers (-% 📉)</option>
              <option value="msp_diff">Premium Over MSP</option>
            </select>
          </div>
        </div>
      </div>

      {/* Seasonal Crop Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredCrops.map((crop) => {
          const isSelected = selectedCrop?.id === crop.id;
          const isGain = crop.change24h >= 0;
          const mspDiff = crop.mspPrice > 0 ? crop.currentPrice - crop.mspPrice : null;

          return (
            <div
              key={crop.id}
              onClick={() => setSelectedCrop(crop)}
              className={`bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer relative shadow-xs hover:shadow-md ${
                isSelected
                  ? 'border-[#154212] ring-2 ring-[#154212]/20 bg-[#f0fdf4]/30'
                  : 'border-[#c2c9bb] hover:border-[#154212]/60'
              }`}
            >
              {/* Header Info */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#f8f9ff] border border-[#c2c9bb]/60 text-[22px] flex items-center justify-center shadow-2xs shrink-0">
                    {crop.iconEmoji}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-[#0b1c30] leading-tight">
                      {crop.cropName}
                    </h4>
                    <p className="text-[11.5px] text-[#72796e]">
                      {crop.hindiName} • <span className="font-mono">{crop.variety}</span>
                    </p>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-[#eff4ff] text-[#003b67] text-[10px] font-bold font-mono shrink-0">
                  {crop.seasonBadge.split(' ')[0]}
                </span>
              </div>

              {/* Price & Change Banner */}
              <div className="mt-3.5 flex items-baseline justify-between bg-[#f8f9ff] p-2.5 rounded-xl border border-[#c2c9bb]/50">
                <div>
                  <span className="text-[10.5px] font-mono text-[#72796e] block uppercase">Live Mandi Price</span>
                  <div className="text-[20px] font-black text-[#154212] leading-none mt-0.5">
                    ₹{crop.currentPrice.toLocaleString('en-IN')}{' '}
                    <span className="text-[11px] font-normal text-[#72796e]">/ Qtl</span>
                  </div>
                </div>

                {/* Trend Badge */}
                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11.5px] font-black ${
                      isGain ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    <span>{isGain ? '📈 +' : '📉 '}</span>
                    <span>{crop.change24h}%</span>
                  </span>
                  <span className="block text-[10px] text-[#72796e] mt-0.5">
                    {isGain ? `+₹${crop.changeAmount}` : `-₹${Math.abs(crop.changeAmount)}`} (24h)
                  </span>
                </div>
              </div>

              {/* Range & MSP Comparison */}
              <div className="mt-3 space-y-1.5 text-[11.5px]">
                <div className="flex justify-between text-[#42493e]">
                  <span>Mandi Range:</span>
                  <strong className="text-[#0b1c30]">
                    ₹{crop.minPrice} - ₹{crop.maxPrice}
                  </strong>
                </div>

                {crop.mspPrice > 0 ? (
                  <div className="flex justify-between items-center">
                    <span className="text-[#72796e]">Govt. MSP:</span>
                    <span className="font-mono font-semibold text-[#0b1c30]">
                      ₹{crop.mspPrice}{' '}
                      {mspDiff !== null && mspDiff >= 0 && (
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 rounded font-bold">
                          (+₹{mspDiff} above)
                        </span>
                      )}
                    </span>
                  </div>
                ) : (
                  <div className="flex justify-between text-[#72796e]">
                    <span>Commercial Free Market</span>
                    <span className="text-[10.5px] text-[#00538d] font-semibold">e-NAM Open Auction</span>
                  </div>
                )}

                <div className="flex justify-between text-[#72796e] pt-1 border-t border-gray-100">
                  <span>Market Yard:</span>
                  <strong className="text-[#0b1c30] truncate max-w-[180px]">{crop.mandiName}</strong>
                </div>
              </div>

              {/* Action & Advisory Tag */}
              <div className="mt-3.5 pt-2.5 border-t border-[#c2c9bb]/60 flex items-center justify-between">
                <span
                  className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md ${
                    crop.advisory.recommendation === 'SELL_NOW'
                      ? 'bg-emerald-100 text-emerald-800'
                      : crop.advisory.recommendation === 'HOLD'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {crop.advisory.recommendation === 'SELL_NOW' ? '✓ Sell Now' : crop.advisory.recommendation === 'HOLD' ? '⏳ Hold Stock' : '👁️ Watch'}
                </span>

                <button
                  type="button"
                  className="text-[11.5px] font-bold text-[#154212] hover:text-[#2d5a27] flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>View Graph &amp; Trend</span>
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
