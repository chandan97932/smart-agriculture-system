import React, { useState } from 'react';
import { Sector } from '../../types';

interface AddFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddField: (field: Omit<Sector, 'id'>) => void;
}

export const AddFieldModal: React.FC<AddFieldModalProps> = ({
  isOpen,
  onClose,
  onAddField,
}) => {
  const [name, setName] = useState('');
  const [crop, setCrop] = useState('Hard Red Winter Wheat');
  const [areaAcres, setAreaAcres] = useState('120');
  const [soilType, setSoilType] = useState('Clay Loam');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddField({
      name: name.trim(),
      crop,
      ndvi: 0.74,
      moisture: 36,
      temp: 27.5,
      status: 'Optimal',
      color: '#3b6934',
      areaAcres: Number(areaAcres) || 100,
      description: `Newly provisioned ${soilType} zone for ${crop}. Multispectral sensors initialized.`,
    });
    setName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#c2c9bb] relative">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#91f78e]/30 text-[#00731e] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">add_location_alt</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">Register New Field</h3>
              <p className="text-[12px] text-[#42493e]">Map IoT nodes to a new cultivation parcel</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#72796e] hover:text-[#0b1c30] p-1 rounded-lg hover:bg-[#eff4ff]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Field Name / Sector Designation
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sector 5 (Southwest Ridge)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3.5 py-2.5 text-[14px] text-[#0b1c30] focus:outline-none focus:border-[#154212] focus:ring-1 focus:ring-[#154212]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
                Crop Variety
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px] text-[#0b1c30] focus:outline-none focus:border-[#154212]"
              >
                <option value="Hard Red Winter Wheat">Wheat (Winter)</option>
                <option value="Yellow Dent Corn">Corn (Dent)</option>
                <option value="Malting Barley">Barley</option>
                <option value="Glycine Max Soy">Soybean</option>
                <option value="Canola Oilseed">Canola</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
                Acreage (Acres)
              </label>
              <input
                type="number"
                value={areaAcres}
                onChange={(e) => setAreaAcres(e.target.value)}
                className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px] text-[#0b1c30] focus:outline-none focus:border-[#154212]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Soil Composition Profile
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px] text-[#0b1c30] focus:outline-none focus:border-[#154212]"
            >
              <option value="Clay Loam">Clay Loam (Moderate Infiltration)</option>
              <option value="Sandy Loam">Sandy Loam (Rapid Drainage)</option>
              <option value="Silty Clay">Silty Clay (High Moisture Retention)</option>
              <option value="Alluvial Silt">Alluvial Silt (High Organic N)</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-[13px] font-medium bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Add Parcel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
