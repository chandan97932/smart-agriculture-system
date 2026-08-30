import React, { useState } from 'react';
import { COMMODITY_PRICES, SOIL_ANALYSIS_DATA } from '../data/mockData';

interface AnalyticsViewProps {
  onOpenSimulation: () => void;
  onOpenExport: () => void;
  customSimulationYield?: number;
  customDeltaPercent?: number;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  onOpenSimulation,
  onOpenExport,
  customSimulationYield,
  customDeltaPercent,
}) => {
  const [selectedCommodity, setSelectedCommodity] = useState<string | null>(null);

  const displayYield = customSimulationYield || 12450;
  const displayDelta = customDeltaPercent || 8.4;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#0b1c30] leading-tight">
            Predictive Yield Analytics
          </h2>
          <p className="text-[14px] text-[#42493e] mt-1">
            Real-time forecasts and harvest intelligence for Sector Alpha-1.
          </p>
        </div>
        <button
          id="btn-run-ai-simulation"
          onClick={onOpenSimulation}
          className="bg-[#2196F3] text-white px-4 py-2.5 rounded-lg text-[14px] font-mono font-medium flex items-center justify-center gap-2 ai-glow hover:bg-[#1976D2] active:scale-[0.98] transition-all shadow-sm cursor-pointer self-start md:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
          <span>Run AI Simulation</span>
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Yield Forecast Hero (Span 8) */}
        <div className="md:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-6 card-shadow flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#2d5a27] opacity-[0.03] rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none"></div>

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <h3 className="text-[12px] font-mono font-semibold text-[#72796e] uppercase tracking-wider mb-1">
                Season Yield Forecast
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-[44px] md:text-[48px] font-bold text-[#154212] leading-none">
                  {displayYield.toLocaleString()}
                </span>
                <span className="text-[18px] text-[#72796e]">Tons (Est.)</span>
              </div>
            </div>

            <div className="bg-[#94f990]/25 text-[#006e1c] px-3 py-1 rounded-full flex items-center gap-1 text-[13px] font-mono font-semibold">
              <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
              <span>+{displayDelta}% vs Last Year</span>
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="flex-1 mt-4 relative min-h-[220px] z-10 flex flex-col justify-end">
            <div className="w-full h-44 border-l-2 border-b-2 border-[#c2c9bb]/60 relative flex items-end justify-between px-2 pb-1 gap-2 sm:gap-4 select-none">
              {/* May */}
              <div className="w-1/5 flex flex-col items-center h-full justify-end group">
                <div className="w-full bg-[#d3e4fe] h-[40%] rounded-t-sm group-hover:bg-[#cbdbf5] transition-colors"></div>
              </div>

              {/* Jun */}
              <div className="w-1/5 flex flex-col items-center h-full justify-end group">
                <div className="w-full bg-[#d3e4fe] h-[55%] rounded-t-sm group-hover:bg-[#cbdbf5] transition-colors"></div>
              </div>

              {/* Jul */}
              <div className="w-1/5 flex flex-col items-center h-full justify-end group">
                <div className="w-full bg-[#d3e4fe] h-[45%] rounded-t-sm group-hover:bg-[#cbdbf5] transition-colors"></div>
              </div>

              {/* Aug (Proj) */}
              <div className="w-1/5 flex flex-col items-center h-full justify-end relative group">
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-[12px] font-mono font-semibold text-[#154212]">
                  Proj.
                </div>
                <div className="w-full bg-[#a1d494] h-[70%] rounded-t-sm group-hover:bg-[#91f78e] transition-colors"></div>
              </div>

              {/* Sep Harvest (Opt) */}
              <div className="w-1/5 flex flex-col items-center h-full justify-end relative group">
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-[12px] font-mono font-semibold text-[#2196F3]">
                  Opt.
                </div>
                <div className="w-full bg-[#2196F3]/85 h-[85%] rounded-t-sm group-hover:bg-[#2196F3] transition-colors shadow-sm"></div>
              </div>
            </div>

            <div className="flex justify-between mt-2 text-[#72796e] text-[12px] font-mono px-2">
              <span className="w-1/5 text-center">May</span>
              <span className="w-1/5 text-center">Jun</span>
              <span className="w-1/5 text-center">Jul</span>
              <span className="w-1/5 text-center">Aug</span>
              <span className="w-1/5 text-center font-semibold text-[#0b1c30]">Sep (Harvest)</span>
            </div>
          </div>
        </div>

        {/* Commodity Prices Widget (Span 4) */}
        <div className="md:col-span-4 bg-white border border-[#E2E8F0] rounded-xl p-6 card-shadow flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[12px] font-mono font-semibold text-[#72796e] uppercase tracking-wider">
              Commodity Prices
            </h3>
            <span className="material-symbols-outlined text-[#72796e] cursor-pointer hover:text-[#0b1c30]">
              more_horiz
            </span>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {COMMODITY_PRICES.map((item) => (
              <div
                key={item.code}
                onClick={() => setSelectedCommodity(item.name)}
                className={`flex justify-between items-center p-3 rounded-xl transition-all cursor-pointer ${
                  selectedCommodity === item.name
                    ? 'bg-[#eff4ff] ring-1 ring-[#154212]/30'
                    : 'bg-[#f8f9ff] hover:bg-[#eff4ff]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[12px] font-mono"
                    style={{ backgroundColor: item.bgColor, color: item.textColor }}
                  >
                    {item.code}
                  </div>
                  <span className="text-[14px] font-medium text-[#0b1c30]">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-[14px] font-mono font-semibold text-[#0b1c30]">
                    ${item.price.toFixed(2)} {item.unit}
                  </div>
                  <div
                    className={`text-[12px] font-mono flex items-center justify-end font-medium ${
                      item.change >= 0 ? 'text-[#006e1c]' : 'text-[#ba1a1a]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {item.change >= 0 ? 'arrow_drop_up' : 'arrow_drop_down'}
                    </span>
                    <span>{Math.abs(item.change).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#c2c9bb]/40 text-center">
            <span className="text-[11px] font-mono text-[#72796e]">
              CBOT Live Futures Feed • Updated 2m ago
            </span>
          </div>
        </div>

        {/* Harvest Readiness Gauges (Span 12) */}
        <div className="md:col-span-12">
          <h3 className="text-[20px] font-semibold text-[#0b1c30] mb-4">Harvest Readiness</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Corn (Field B2) */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 card-shadow flex items-center gap-4 hover:border-[#c2c9bb] transition-all">
              <div className="relative w-16 h-16 shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-[#eff4ff]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                  />
                  <path
                    className="text-[#78dc77]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="85, 100"
                    strokeWidth="3.2"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[14px] font-mono font-bold text-[#0b1c30]">
                  85%
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-[15px] font-semibold text-[#0b1c30] truncate">Corn (Field B2)</div>
                <div className="text-[13px] text-[#72796e] mt-0.5">Est. Harvest: 12 Days</div>
                <div className="mt-2 inline-block px-2.5 py-0.5 bg-[#2196F3]/10 text-[#2196F3] text-[11px] font-mono font-semibold rounded-full">
                  Optimal Drying
                </div>
              </div>
            </div>

            {/* Wheat (Field A1) */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 card-shadow flex items-center gap-4 hover:border-[#c2c9bb] transition-all">
              <div className="relative w-16 h-16 shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-[#eff4ff]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                  />
                  <path
                    className="text-[#154212]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="100, 100"
                    strokeWidth="3.2"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[14px] font-mono font-bold text-[#0b1c30]">
                  100%
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-[15px] font-semibold text-[#0b1c30] truncate">Wheat (Field A1)</div>
                <div className="text-[13px] text-[#72796e] mt-0.5">Ready for Harvest</div>
                <div className="mt-2 inline-block px-2.5 py-0.5 bg-[#91f78e]/30 text-[#00731e] text-[11px] font-mono font-semibold rounded-full">
                  Action Required
                </div>
              </div>
            </div>

            {/* Soy (Field C3) */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 card-shadow flex items-center gap-4 hover:border-[#c2c9bb] transition-all">
              <div className="relative w-16 h-16 shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-[#eff4ff]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                  />
                  <path
                    className="text-[#d97706]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="45, 100"
                    strokeWidth="3.2"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[14px] font-mono font-bold text-[#0b1c30]">
                  45%
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-[15px] font-semibold text-[#0b1c30] truncate">Soy (Field C3)</div>
                <div className="text-[13px] text-[#72796e] mt-0.5">Est. Harvest: 45 Days</div>
                <div className="mt-2 inline-block px-2.5 py-0.5 bg-[#eff4ff] text-[#42493e] text-[11px] font-mono font-semibold rounded-full">
                  Vegetative Stage
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soil Analysis Data Table (Span 12) */}
        <div className="md:col-span-12 bg-white border border-[#E2E8F0] rounded-xl p-6 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[12px] font-mono font-semibold text-[#72796e] uppercase tracking-wider">
              Soil Analysis (N-P-K)
            </h3>
            <button
              onClick={onOpenExport}
              className="text-[14px] font-mono font-medium text-[#154212] hover:underline cursor-pointer"
            >
              Export Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[13px] font-mono text-[#72796e]">
                  <th className="py-2.5 px-4">Zone ID</th>
                  <th className="py-2.5 px-4">Nitrogen (N)</th>
                  <th className="py-2.5 px-4">Phosphorus (P)</th>
                  <th className="py-2.5 px-4">Potassium (K)</th>
                  <th className="py-2.5 px-4">Moisture</th>
                  <th className="py-2.5 px-4">AI Recommendation</th>
                </tr>
              </thead>
              <tbody className="text-[14px]">
                {SOIL_ANALYSIS_DATA.map((row, idx) => (
                  <tr
                    key={row.zoneId}
                    className={`border-b border-[#E2E8F0] hover:bg-[#eff4ff]/60 transition-colors ${
                      idx % 2 === 0 ? 'bg-[#F8FAF8]' : 'bg-white'
                    }`}
                  >
                    <td className="py-3 px-4 font-semibold text-[#0b1c30]">{row.zoneId}</td>
                    <td
                      className={`py-3 px-4 font-mono ${
                        row.nitrogen.status === 'optimal'
                          ? 'text-[#006e1c]'
                          : row.nitrogen.status === 'low'
                          ? 'text-[#ba1a1a] font-semibold'
                          : 'text-[#0b1c30]'
                      }`}
                    >
                      {row.nitrogen.value}
                    </td>
                    <td
                      className={`py-3 px-4 font-mono ${
                        row.phosphorus.status === 'marginal'
                          ? 'text-[#d97706] font-semibold'
                          : 'text-[#0b1c30]'
                      }`}
                    >
                      {row.phosphorus.value}
                    </td>
                    <td
                      className={`py-3 px-4 font-mono ${
                        row.potassium.status === 'low'
                          ? 'text-[#ba1a1a] font-semibold'
                          : 'text-[#0b1c30]'
                      }`}
                    >
                      {row.potassium.value}
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-[#0b1c30]">{row.moisture}%</td>
                    <td
                      className={`py-3 px-4 ${
                        row.hasAction
                          ? 'text-[#2196F3] font-medium tech-blue-accent pl-3'
                          : 'text-[#72796e]'
                      }`}
                    >
                      {row.recommendation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
