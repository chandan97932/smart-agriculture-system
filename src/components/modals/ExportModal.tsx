import React, { useState } from 'react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  dataTypeName?: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  dataTypeName = 'Farm Telemetry & NDVI Records',
}) => {
  const [format, setFormat] = useState('CSV');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#eff4ff] text-[#154212] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">download</span>
            </div>
            <div>
              <h3 className="text-[17px] font-semibold text-[#0b1c30]">Export Data</h3>
              <p className="text-[12px] text-[#42493e]">{dataTypeName}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-3.5 text-[14px]">
          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              File Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['CSV', 'JSON', 'GeoJSON'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`py-2 px-3 text-[13px] rounded-lg border font-medium transition-colors ${
                    format === fmt
                      ? 'bg-[#154212] text-white border-[#154212]'
                      : 'bg-[#f8f9ff] text-[#42493e] border-[#c2c9bb]'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-mono font-medium text-[#42493e] uppercase mb-1">
              Time Horizon
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-lg px-3 py-2 text-[13px]"
            >
              <option value="Today (High Frequency 5m)">Today (High Frequency 5m)</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Full Growing Season (YTD)">Full Growing Season (YTD)</option>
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
              onClick={handleExport}
              className="px-4 py-2 text-[13px] font-medium bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg flex items-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">
                {downloaded ? 'check' : 'file_download'}
              </span>
              <span>{downloaded ? 'Exported!' : `Download .${format.toLowerCase()}`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
