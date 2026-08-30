import React from 'react';
import { Sector } from '../../types';

interface SectorDetailsModalProps {
  sector: Sector | null;
  onClose: () => void;
  onNavigateToIrrigation: () => void;
  onNavigateToDoctor?: (sector: Sector) => void;
}

export const SectorDetailsModal: React.FC<SectorDetailsModalProps> = ({
  sector,
  onClose,
  onNavigateToIrrigation,
  onNavigateToDoctor,
}) => {
  if (!sector) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: sector.color }}
            ></div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">{sector.name}</h3>
              <p className="text-[12px] text-[#42493e]">{sector.crop} • {sector.areaAcres} Acres</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[14px]">
          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#eff4ff] p-3 rounded-xl border border-[#c2c9bb]/50 text-center">
              <span className="text-[11px] font-mono text-[#42493e] uppercase">NDVI Index</span>
              <p className="text-[20px] font-bold text-[#0b1c30] mt-0.5">{sector.ndvi}</p>
            </div>
            <div className="bg-[#eff4ff] p-3 rounded-xl border border-[#c2c9bb]/50 text-center">
              <span className="text-[11px] font-mono text-[#42493e] uppercase">Moisture</span>
              <p className="text-[20px] font-bold text-[#00538d] mt-0.5">{sector.moisture}%</p>
            </div>
            <div className="bg-[#eff4ff] p-3 rounded-xl border border-[#c2c9bb]/50 text-center">
              <span className="text-[11px] font-mono text-[#42493e] uppercase">Temp</span>
              <p className="text-[20px] font-bold text-[#ba1a1a] mt-0.5">{sector.temp}°C</p>
            </div>
          </div>

          <div className="p-3.5 bg-[#f8f9ff] rounded-xl border border-[#c2c9bb]/60 space-y-1">
            <h4 className="text-[12px] font-mono font-semibold uppercase text-[#42493e]">
              Agronomic Evaluation
            </h4>
            <p className="text-[13px] text-[#0b1c30] leading-relaxed">
              {sector.description}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row justify-end items-center gap-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-3 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg"
            >
              Close
            </button>
            {onNavigateToDoctor && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToDoctor(sector);
                }}
                className="w-full sm:w-auto px-3.5 py-2 text-[13px] font-semibold bg-[#eff4ff] hover:bg-[#dce9ff] text-[#154212] border border-[#154212]/30 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">psychology_alt</span>
                <span>AI Disease Check</span>
              </button>
            )}
            <button
              onClick={() => {
                onClose();
                onNavigateToIrrigation();
              }}
              className="w-full sm:w-auto px-3.5 py-2 text-[13px] font-medium bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">water_drop</span>
              <span>Irrigation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
