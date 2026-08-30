import React, { useState } from 'react';
import { ZoneStatus } from '../types';
import { WATER_CONSUMPTION_DATA } from '../data/mockData';

interface IrrigationViewProps {
  zones: ZoneStatus[];
  onToggleValve: (zoneId: string) => void;
  onStartManualWatering: (zoneId: string, durationMinutes: number) => void;
}

export const IrrigationView: React.FC<IrrigationViewProps> = ({
  zones,
  onToggleValve,
  onStartManualWatering,
}) => {
  const [showAiAlert, setShowAiAlert] = useState(true);
  const [scheduleSuspended, setScheduleSuspended] = useState(false);
  const [autoScheduleActive, setAutoScheduleActive] = useState(true);
  const [selectedZoneForManual, setSelectedZoneForManual] = useState('zone-2');
  const [manualDuration, setManualDuration] = useState(45);
  const [isWateringActive, setIsWateringActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [consumptionView, setConsumptionView] = useState<'day' | 'week' | 'month'>('week');

  const handleSuspendSchedule = () => {
    setScheduleSuspended(true);
  };

  const handleStartWatering = () => {
    setIsWateringActive(true);
    setTimeRemaining(manualDuration);
    onStartManualWatering(selectedZoneForManual, manualDuration);
  };

  const activeZoneObj = zones.find((z) => z.id === selectedZoneForManual) || zones[1] || zones[0];

  return (
    <div className="space-y-6">
      {/* Page Title & Status */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#0b1c30] leading-tight">
            Irrigation Control Center
          </h2>
          <p className="text-[14px] text-[#42493e] mt-1">
            Real-time management for Sector Alpha-1
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#94f990] text-[#005313] text-[12px] font-mono font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#006e1c] mr-2 animate-pulse"></span>
            {scheduleSuspended ? 'Schedule Suspended (Rain Delay)' : 'System Optimal'}
          </span>
        </div>
      </div>

      {/* Smart Alert (AI Driven) */}
      {showAiAlert && (
        <div className="bg-white rounded-xl border-l-4 border-l-[#2196F3] card-shadow border border-[#c2c9bb]/60 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
          <div
            className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at right, #2196F3 0%, transparent 70%)',
            }}
          ></div>
          <div className="flex items-start gap-3 relative z-10">
            <span className="material-symbols-outlined text-[#2196F3] text-[30px] shrink-0 mt-0.5">
              auto_awesome
            </span>
            <div>
              <h3 className="text-[14px] font-mono font-semibold text-[#0b1c30] mb-0.5">
                AI Recommendation
              </h3>
              <p className="text-[14px] text-[#42493e] leading-relaxed">
                {scheduleSuspended
                  ? 'Rain Delay Protocol Enabled: Irrigation for Zone 3 & 4 has been suspended. Conserving ~1,400 Gallons.'
                  : 'Forecast indicates 80% chance of heavy rainfall in 4 hours. Recommend suspending Zone 3 & 4 scheduled irrigation to conserve water.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full md:w-auto relative z-10 shrink-0">
            <button
              onClick={() => setShowAiAlert(false)}
              className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-[#2d5a27] text-[#2d5a27] text-[14px] font-mono font-medium hover:bg-[#eff4ff] transition-colors cursor-pointer"
            >
              Dismiss
            </button>
            <button
              onClick={handleSuspendSchedule}
              disabled={scheduleSuspended}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-[14px] font-mono font-medium text-white transition-all ai-glow shadow-sm cursor-pointer ${
                scheduleSuspended ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#2196F3] hover:bg-blue-600'
              }`}
            >
              {scheduleSuspended ? 'Suspended' : 'Suspend Schedule'}
            </button>
          </div>
        </div>
      )}

      {/* 2-Column Grid: Left Zones Table (7 cols) + Right Controls (5 cols) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column: Field Zones Status Table (7 cols) */}
        <div className="md:col-span-7 bg-white rounded-xl card-shadow border border-[#c2c9bb]/60 flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-[#c2c9bb]/60 flex justify-between items-center">
            <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
              Field Zones Status
            </h3>
            <span className="material-symbols-outlined text-[#72796e] text-[20px] cursor-pointer hover:text-[#0b1c30]">
              more_horiz
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 px-3 py-2 text-[14px] font-mono text-[#42493e] border-b border-[#c2c9bb]/30">
              <div className="col-span-4">Zone Name</div>
              <div className="col-span-4 text-center">Moisture Level</div>
              <div className="col-span-4 text-right">Valve Status</div>
            </div>

            {/* Zone List */}
            {zones.map((zone) => {
              const isZone2 = zone.id === 'zone-2';
              const isOpen = zone.valveStatus === 'Open' || (isZone2 && isWateringActive);

              return (
                <div
                  key={zone.id}
                  onClick={() => setSelectedZoneForManual(zone.id)}
                  className={`grid grid-cols-12 gap-2 px-3.5 py-3 items-center rounded-xl transition-all cursor-pointer group ${
                    selectedZoneForManual === zone.id
                      ? 'bg-[#eff4ff] ring-1 ring-[#154212]/30'
                      : 'bg-[#f8f9ff] hover:bg-[#eff4ff]'
                  }`}
                >
                  {/* Zone Name & Icon */}
                  <div className="col-span-4 flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isOpen
                          ? 'bg-[#91f78e]/30 text-[#00731e]'
                          : zone.moistureLevel < 30
                          ? 'bg-[#ffdad6] text-[#ba1a1a]'
                          : 'bg-[#dce9ff] text-[#42493e]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">grass</span>
                    </div>
                    <span className="text-[14px] font-medium text-[#0b1c30] truncate">
                      {zone.name}
                    </span>
                  </div>

                  {/* Moisture Progress Bar */}
                  <div className="col-span-4 flex flex-col items-center px-1">
                    <span
                      className={`text-[14px] font-mono font-bold ${
                        zone.moistureLevel < 30
                          ? 'text-[#ba1a1a]'
                          : zone.moistureLevel > 80
                          ? 'text-[#00538d]'
                          : 'text-[#154212]'
                      }`}
                    >
                      {zone.moistureLevel}%
                    </span>
                    <div className="w-full bg-[#d3e4fe] rounded-full h-1.5 mt-1 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          zone.moistureLevel < 30
                            ? 'bg-[#ba1a1a]'
                            : zone.moistureLevel > 80
                            ? 'bg-[#00538d]'
                            : 'bg-[#154212]'
                        }`}
                        style={{ width: `${zone.moistureLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Status Pill & Action */}
                  <div className="col-span-4 flex justify-end items-center gap-2">
                    {isOpen ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#94f990] text-[#005313] text-[12px] font-mono font-medium">
                        Open
                      </span>
                    ) : zone.moistureLevel < 30 ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#ffdad6] text-[#ba1a1a] text-[12px] font-mono font-medium">
                        Closed (Low)
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#d3e4fe] text-[#42493e] text-[12px] font-mono font-medium">
                        Closed
                      </span>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleValve(zone.id);
                      }}
                      title="Toggle Valve"
                      className="opacity-0 group-hover:opacity-100 text-[#154212] hover:text-[#2d5a27] transition-all p-1"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {isOpen ? 'stop_circle' : 'play_circle'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: System Controls & Weather (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-6">
          {/* Control Panel (Auto/Manual) */}
          <div className="bg-white rounded-xl card-shadow border border-[#c2c9bb]/60 p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-[#c2c9bb]/60 pb-3">
              <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
                System Controls
              </h3>

              {/* Auto-Schedule Toggle */}
              <label className="flex items-center cursor-pointer relative select-none">
                <span className="mr-2.5 text-[12px] font-mono text-[#42493e]">
                  Auto-Schedule
                </span>
                <input
                  type="checkbox"
                  checked={autoScheduleActive}
                  onChange={(e) => setAutoScheduleActive(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#c2c9bb] rounded-full peer peer-checked:bg-[#2d5a27] transition-colors relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
              </label>
            </div>

            <div className="flex-1 flex flex-col justify-center space-y-4">
              <div className="bg-[#f8f9ff] p-4 rounded-xl border border-[#c2c9bb]/40">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[14px] font-medium text-[#0b1c30]">
                    Manual Override: {activeZoneObj.name}
                  </span>
                  <span className="text-[14px] font-mono font-bold text-[#154212]">
                    {manualDuration} min
                  </span>
                </div>

                <input
                  type="range"
                  min="5"
                  max="120"
                  step="5"
                  value={manualDuration}
                  onChange={(e) => setManualDuration(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#d3e4fe] rounded-lg appearance-none cursor-pointer accent-[#2d5a27]"
                />
                <div className="flex justify-between mt-1 text-[10px] text-[#72796e] font-mono">
                  <span>0m</span>
                  <span>60m</span>
                  <span>120m</span>
                </div>

                <div className="mt-4">
                  <button
                    id="btn-start-watering"
                    onClick={handleStartWatering}
                    className={`w-full py-2.5 rounded-lg text-[14px] font-mono font-medium text-white transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer ${
                      isWateringActive
                        ? 'bg-[#00538d] hover:bg-[#003b67]'
                        : 'bg-[#2d5a27] hover:bg-[#154212]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {isWateringActive ? 'pause_circle' : 'water_drop'}
                    </span>
                    <span>
                      {isWateringActive
                        ? `Watering Active (${timeRemaining}m)`
                        : 'Start Watering'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="text-[13px] text-[#42493e]">
                  Next scheduled cycle:{' '}
                  <span className="font-semibold text-[#0b1c30]">Tomorrow, 05:00 AM</span>
                </p>
              </div>
            </div>
          </div>

          {/* Weather Widget */}
          <div className="bg-white rounded-xl card-shadow border border-[#c2c9bb]/60 p-4 flex items-center h-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00538d]/5 to-transparent pointer-events-none"></div>
            <div className="relative z-10 flex w-full items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[46px] text-[#00538d]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  partly_cloudy_day
                </span>
                <div>
                  <h4 className="text-[24px] font-bold text-[#0b1c30] leading-tight">24°C</h4>
                  <p className="text-[13px] text-[#42493e]">Partly Cloudy</p>
                </div>
              </div>
              <div className="border-l border-[#c2c9bb]/60 pl-4 py-1 space-y-1 text-[13px]">
                <div className="flex items-center gap-1.5 text-[#42493e]">
                  <span className="material-symbols-outlined text-[16px]">humidity_percentage</span>
                  <span className="font-mono font-medium">65%</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#42493e]">
                  <span className="material-symbols-outlined text-[16px]">air</span>
                  <span className="font-mono font-medium">12 km/h</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#2196F3]">
                  <span className="material-symbols-outlined text-[16px]">water_drop</span>
                  <span className="font-mono font-semibold">80% in 4h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full Width: Water Consumption (Last 7 Days) */}
      <div className="bg-white rounded-xl card-shadow border border-[#c2c9bb]/60 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
              Water Consumption (Last 7 Days)
            </h3>
            <p className="text-[14px] text-[#42493e] mt-0.5">
              Total: <strong className="text-[#0b1c30]">12,450 Gallons</strong>{' '}
              <span className="text-[#006e1c] text-[12px] ml-1.5 font-semibold">
                ↓ 12% vs last week
              </span>
            </p>
          </div>
          <div className="flex space-x-1">
            {(['day', 'week', 'month'] as const).map((view) => (
              <button
                key={view}
                onClick={() => setConsumptionView(view)}
                className={`px-3 py-1 rounded-md text-[12px] font-mono capitalize transition-colors cursor-pointer ${
                  consumptionView === view
                    ? 'bg-[#2d5a27] text-white font-semibold'
                    : 'bg-[#eff4ff] text-[#42493e] hover:bg-[#dce9ff]'
                }`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Chart Area with Tooltips */}
        <div className="h-48 w-full flex items-end justify-between gap-2.5 pt-4 border-b border-l border-[#c2c9bb]/40 pb-1 pl-2 relative select-none">
          {/* Y-axis labels */}
          <div className="absolute -left-7 top-0 bottom-0 flex flex-col justify-between text-[10px] text-[#72796e] font-mono py-1">
            <span>3k</span>
            <span>2k</span>
            <span>1k</span>
            <span>0</span>
          </div>

          {/* Dynamic Bars */}
          {WATER_CONSUMPTION_DATA[consumptionView].map((item, idx) => {
            const isPeak = item.label === 'Fri';
            const isRainDelay = item.label === 'Sun';

            return (
              <div
                key={idx}
                className="w-full flex flex-col items-center h-full justify-end group relative"
              >
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0b1c30] text-white text-[11px] font-mono px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-20 shadow-md">
                  {item.note}
                </div>

                {/* Bar */}
                <div
                  className={`w-full rounded-t-sm transition-all duration-300 cursor-pointer ${
                    isRainDelay
                      ? 'bg-[#2196F3]/70 hover:bg-[#2196F3]'
                      : isPeak
                      ? 'bg-[#154212] hover:bg-[#2d5a27]'
                      : 'bg-[#2d5a27]/35 hover:bg-[#2d5a27]/60'
                  }`}
                  style={{ height: `${item.percent || 45}%` }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between mt-2 text-[11px] text-[#42493e] font-mono pl-2">
          {WATER_CONSUMPTION_DATA[consumptionView].map((item, idx) => (
            <span
              key={idx}
              className={`w-full text-center ${
                item.label === 'Sun' ? 'text-[#154212] font-bold' : ''
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
