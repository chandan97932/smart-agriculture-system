import React, { useState } from 'react';
import { FarmLocation } from '../../types';
import { detectCurrentGeolocation } from '../../data/locations';

interface WeatherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: FarmLocation;
  onLocationChange: (loc: FarmLocation) => void;
}

export const WeatherModal: React.FC<WeatherModalProps> = ({
  isOpen,
  onClose,
  currentLocation,
  onLocationChange,
}) => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectMsg, setDetectMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLiveGpsRefresh = async () => {
    setIsDetecting(true);
    setDetectMsg('Detecting GPS & microclimate station...');
    try {
      const res = await detectCurrentGeolocation();
      onLocationChange(res.matchedLocation);
      setDetectMsg(`📍 Synced with GPS: ${res.displayName}`);
      setTimeout(() => {
        setIsDetecting(false);
        setDetectMsg(null);
      }, 2000);
    } catch (e: any) {
      setDetectMsg(e.message || 'GPS detection failed.');
      setTimeout(() => {
        setIsDetecting(false);
        setDetectMsg(null);
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#dce9ff] text-[#00538d] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">cloud</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">
                {currentLocation.name} Microclimate &amp; Radar
              </h3>
              <p className="text-[12px] text-[#42493e]">
                Zone: {currentLocation.climateZone}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[14px]">
          {/* Active Location Info & Live GPS Refresh */}
          <div className="flex items-center justify-between p-3 bg-[#f8f9ff] rounded-xl border border-[#c2c9bb]/60">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#154212] text-[20px]">pin_drop</span>
              <div>
                <p className="text-[12.5px] font-bold text-[#0b1c30]">{currentLocation.name}</p>
                <p className="text-[10.5px] text-[#72796e]">
                  GPS: {currentLocation.lat.toFixed(4)}°N, {currentLocation.lng.toFixed(4)}°E • {currentLocation.soilType}
                </p>
              </div>
            </div>
            <button
              onClick={handleLiveGpsRefresh}
              disabled={isDetecting}
              className="flex items-center gap-1 px-2.5 py-1 bg-[#00538d] hover:bg-[#003b67] text-white text-[11px] font-medium rounded-lg transition-colors shrink-0 disabled:opacity-50"
            >
              <span className={`material-symbols-outlined text-[14px] ${isDetecting ? 'animate-spin' : ''}`}>
                {isDetecting ? 'sync' : 'my_location'}
              </span>
              <span>{isDetecting ? 'Syncing...' : 'Live GPS'}</span>
            </button>
          </div>

          {detectMsg && (
            <div className="p-2 bg-[#dce9ff] text-[#003b67] text-[11.5px] font-medium rounded-lg text-center animate-in fade-in">
              {detectMsg}
            </div>
          )}

          {/* Current Microclimate Banner */}
          <div className="flex items-center justify-between p-4 bg-[#eff4ff] rounded-xl border border-[#c2c9bb]/60">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[44px] text-[#00538d]">
                partly_cloudy_day
              </span>
              <div>
                <div className="text-[32px] font-bold text-[#0b1c30] leading-none">
                  {currentLocation.weatherTemp}°C
                </div>
                <div className="text-[12px] text-[#42493e] mt-1">
                  {currentLocation.weatherCondition} • High {currentLocation.weatherTemp + 4}°C
                </div>
              </div>
            </div>
            <div className="text-right space-y-1 text-[12px] text-[#42493e]">
              <div>Humidity: <strong className="text-[#0b1c30]">{currentLocation.humidity}%</strong></div>
              <div>Rainfall Risk: <strong className="text-[#2196F3]">{currentLocation.rainfallProbability}%</strong></div>
              <div>Mandi: <strong className="text-[#154212]">{currentLocation.mandiBenchmark.split('(')[0]}</strong></div>
            </div>
          </div>

          {/* 24-Hour Forecast */}
          <div className="space-y-2">
            <h4 className="text-[12px] font-mono font-semibold uppercase text-[#42493e]">
              Next 24-Hour Precipitation Forecast ({currentLocation.district})
            </h4>
            <div className="grid grid-cols-4 gap-2 text-center text-[12px]">
              <div className="p-2 bg-[#f8f9ff] rounded-lg border border-[#c2c9bb]/40">
                <span className="text-[#72796e]">12:00</span>
                <p className="font-semibold text-[#0b1c30] my-1">{currentLocation.weatherTemp - 2}°C</p>
                <span className="text-[11px] text-gray-500">{Math.max(5, currentLocation.rainfallProbability - 15)}%</span>
              </div>
              <div className="p-2 bg-[#f8f9ff] rounded-lg border border-[#c2c9bb]/40">
                <span className="text-[#72796e]">14:00</span>
                <p className="font-semibold text-[#0b1c30] my-1">{currentLocation.weatherTemp}°C</p>
                <span className="text-[11px] text-gray-500">{currentLocation.rainfallProbability}%</span>
              </div>
              <div className="p-2 bg-[#2196F3]/15 rounded-lg border border-[#2196F3]/40">
                <span className="text-[#00538d] font-semibold">16:00</span>
                <p className="font-semibold text-[#0b1c30] my-1">{currentLocation.weatherTemp - 3}°C</p>
                <span className="text-[11px] text-[#2196F3] font-bold">
                  {Math.min(95, currentLocation.rainfallProbability + 20)}% Rain
                </span>
              </div>
              <div className="p-2 bg-[#2196F3]/15 rounded-lg border border-[#2196F3]/40">
                <span className="text-[#00538d] font-semibold">18:00</span>
                <p className="font-semibold text-[#0b1c30] my-1">{currentLocation.weatherTemp - 5}°C</p>
                <span className="text-[11px] text-[#2196F3] font-bold">
                  {Math.min(85, currentLocation.rainfallProbability + 10)}% Showers
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg shadow-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
