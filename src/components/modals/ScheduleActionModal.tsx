import React, { useState } from 'react';

interface ScheduleActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (action: string) => void;
}

export const ScheduleActionModal: React.FC<ScheduleActionModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [selectedDosage, setSelectedDosage] = useState('40lb/ac');
  const [scheduledTime, setScheduledTime] = useState('Within 24 Hours');
  const [rig, setRig] = useState('Autonomous Drone Sprayer Alpha');

  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm(`Scheduled Nitrogen application (${selectedDosage}) for Sector 4 via ${rig} (${scheduledTime})`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#2196F3]/10 text-[#2196F3] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">science</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">Schedule Nutrient Treatment</h3>
              <p className="text-[12px] text-[#42493e]">Target: Sector 4 (NDVI Recovery Protocol)</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[14px]">
          <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c2c9bb]/60 text-[13px] text-[#0b1c30]">
            <strong className="text-[#2196F3] font-semibold">AI Recommendation:</strong> Apply 40lb/ac high-nitrogen foliar mix before the next warm sun cycle to boost vegetative chlorophyll synthesis.
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Dosage &amp; Formulation
            </label>
            <select
              value={selectedDosage}
              onChange={(e) => setSelectedDosage(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="40lb/ac">40 lb / Acre (Urea-Ammonium Nitrate 28%)</option>
              <option value="50lb/ac">50 lb / Acre (High Efficacy Fast-Release)</option>
              <option value="30lb/ac">30 lb / Acre (Gradual Organic Bio-Soluble)</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Execution Window
            </label>
            <select
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Within 24 Hours">Immediate (Within 24 Hours - Optimal)</option>
              <option value="Tomorrow at Dawn (05:30 AM)">Tomorrow at Dawn (05:30 AM - Low Wind)</option>
              <option value="Post-Rain Window (In 48h)">Post-Rain Window (In 48h)</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Equipment Dispatch
            </label>
            <select
              value={rig}
              onChange={(e) => setRig(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Autonomous Drone Sprayer Alpha">Autonomous Drone Sprayer Alpha (Precision GPS)</option>
              <option value="Tractor Boom Line #4">Tractor Boom Line #4 (High Volume)</option>
            </select>
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-4 py-2 text-[13px] font-medium bg-[#2196F3] hover:bg-[#1976D2] text-white rounded-lg ai-glow shadow-sm"
            >
              Confirm &amp; Dispatch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
