import React, { useState } from 'react';

interface RunSimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRunSimulation: (result: { yieldEst: number; deltaPercent: number; summary: string }) => void;
}

export const RunSimulationModal: React.FC<RunSimulationModalProps> = ({
  isOpen,
  onClose,
  onRunSimulation,
}) => {
  const [irrigationStrategy, setIrrigationStrategy] = useState('Predictive Smart AI (Weather-Grounded)');
  const [nitrogenRegime, setNitrogenRegime] = useState('Optimized Variable Rate (VRA)');
  const [weatherScenario, setWeatherScenario] = useState('Late Season Heatwave (+2.2°C)');
  const [isSimulating, setIsSimulating] = useState(false);

  if (!isOpen) return null;

  const handleRun = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      onRunSimulation({
        yieldEst: 13240,
        deltaPercent: 12.8,
        summary: `Simulation completed under ${irrigationStrategy} & ${nitrogenRegime}. Estimated yield enhanced to 13,240 Tons (+12.8%). Risk of soil dryness mitigated by 42%.`,
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#2196F3]/15 text-[#2196F3] rounded-lg">
              <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">AI Crop Yield Simulation Engine</h3>
              <p className="text-[12px] text-[#42493e]">Monte Carlo predictive model based on 10-year NDVI &amp; climate historicals</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[14px]">
          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Irrigation Automation Model
            </label>
            <select
              value={irrigationStrategy}
              onChange={(e) => setIrrigationStrategy(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Predictive Smart AI (Weather-Grounded)">Predictive Smart AI (Weather-Grounded)</option>
              <option value="Fixed Interval Scheduled (Daily 05:00)">Fixed Interval Scheduled (Daily 05:00)</option>
              <option value="Aggressive Drought-Resistance Protocol">Aggressive Drought-Resistance Protocol</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Fertilization &amp; Nitrogen Prescription
            </label>
            <select
              value={nitrogenRegime}
              onChange={(e) => setNitrogenRegime(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Optimized Variable Rate (VRA)">Optimized Variable Rate (VRA Multispectral)</option>
              <option value="Standard Uniform 50lb/ac">Standard Uniform 50lb/ac</option>
              <option value="Conservative Low Carbon Footprint">Conservative Low Carbon Footprint</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Simulated Weather Stress Test
            </label>
            <select
              value={weatherScenario}
              onChange={(e) => setWeatherScenario(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Late Season Heatwave (+2.2°C)">Late Season Heatwave (+2.2°C ambient shift)</option>
              <option value="Frequent Flash Rainfall (+40mm)">Frequent Flash Rainfall (+40mm excessive moisture)</option>
              <option value="Baseline Climate Normals">Baseline Climate Normals (Standard Season)</option>
            </select>
          </div>

          <div className="p-3.5 bg-[#eff4ff] rounded-xl border border-[#c2c9bb]/60 text-[12px] text-[#0b1c30] flex items-start gap-2.5">
            <span className="material-symbols-outlined text-[#2196F3] text-[18px] shrink-0 mt-0.5">info</span>
            <span>Simulating across 540 acres over 1,000 synthetic microclimate perturbations. Expected compute time: ~1s.</span>
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              onClick={onClose}
              disabled={isSimulating}
              className="px-4 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleRun}
              disabled={isSimulating}
              className="px-5 py-2 text-[13px] font-medium bg-[#2196F3] hover:bg-[#1976D2] text-white rounded-lg ai-glow shadow-sm flex items-center gap-2 cursor-pointer"
            >
              {isSimulating ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
                  <span>Calculating Model...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                  <span>Execute AI Simulation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
