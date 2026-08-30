import React, { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [farmName, setFarmName] = useState('Sector Alpha-1 (Primary Grain Hub)');
  const [autoDripThreshold, setAutoDripThreshold] = useState('30%');
  const [ndviRefreshInterval, setNdviRefreshInterval] = useState('Every 6 Hours (Drone/Sentinel-2)');
  const [rainDelaySmartTrigger, setRainDelaySmartTrigger] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#dce9ff] text-[#003b67] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">Farm &amp; Telemetry Settings</h3>
              <p className="text-[12px] text-[#42493e]">Configure global thresholds and AI thresholds</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[14px]">
          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Farm Hub Name
            </label>
            <input
              type="text"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px] text-[#0b1c30]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Low Moisture Auto-Trigger Threshold
            </label>
            <select
              value={autoDripThreshold}
              onChange={(e) => setAutoDripThreshold(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="25%">25% (Extreme Dryness Alert)</option>
              <option value="30%">30% (Standard Cultivar Level)</option>
              <option value="35%">35% (Early Hydration Cushion)</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Multispectral NDVI Sync Cadence
            </label>
            <select
              value={ndviRefreshInterval}
              onChange={(e) => setNdviRefreshInterval(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Every 6 Hours (Drone/Sentinel-2)">Every 6 Hours (Drone/Sentinel-2)</option>
              <option value="Daily at Midnight">Daily at Midnight</option>
              <option value="Real-time Probe Optical Proxies">Real-time Probe Optical Proxies</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-[#f8f9ff] rounded-xl border border-[#c2c9bb]/60">
            <div>
              <p className="text-[13px] font-medium text-[#0b1c30]">Predictive Rain Delay</p>
              <p className="text-[11px] text-[#42493e]">Auto-pause scheduled irrigation if &gt;70% rain probability</p>
            </div>
            <input
              type="checkbox"
              checked={rainDelaySmartTrigger}
              onChange={(e) => setRainDelaySmartTrigger(e.target.checked)}
              className="w-4 h-4 text-[#154212] rounded accent-[#154212]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium bg-[#154212] text-white hover:bg-[#2d5a27] rounded-lg"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
