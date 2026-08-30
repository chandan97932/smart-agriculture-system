import React, { useState } from 'react';
import { AnomalyItem, MaintenanceLog } from '../types';
import { MAINTENANCE_LOGS } from '../data/mockData';

interface AlertsViewProps {
  anomalies: AnomalyItem[];
  onOpenDiagnostics: () => void;
  onOpenExport: () => void;
  onExecuteDripSequence: () => void;
  onResolveAnomaly: (id: string) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({
  anomalies,
  onOpenDiagnostics,
  onOpenExport,
  onExecuteDripSequence,
  onResolveAnomaly,
}) => {
  const [showAiBanner, setShowAiBanner] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'critical' | 'warning'>('all');
  const [showAllLogsModal, setShowAllLogsModal] = useState(false);
  const [sequenceExecuted, setSequenceExecuted] = useState(false);

  const filteredAnomalies = anomalies.filter((a) => {
    if (filterSeverity === 'all') return true;
    return a.severity === filterSeverity;
  });

  const handleExecute = () => {
    setSequenceExecuted(true);
    onExecuteDripSequence();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#0b1c30] leading-tight">
            System Health Center
          </h2>
          <p className="text-[14px] text-[#42493e] mt-1">
            Monitor infrastructure status and recent AI-detected anomalies.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            id="btn-export-logs"
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#c2c9bb] rounded-lg text-[14px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] transition-colors shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Logs</span>
          </button>
          <button
            id="btn-run-diagnostics"
            onClick={onOpenDiagnostics}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg text-[14px] font-medium transition-all shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            <span>Run Diagnostics</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): AI Banner & Anomalies */}
        <div className="lg:col-span-8 space-y-6">
          {/* Smart Alerts AI Banner */}
          {showAiBanner && (
            <div className="bg-white rounded-xl p-6 border border-[#c2c9bb]/60 card-shadow border-l-4 border-l-[#2196F3] relative overflow-hidden">
              <div className="absolute right-2 top-2 opacity-5 pointer-events-none select-none">
                <span className="material-symbols-outlined text-[130px]">smart_toy</span>
              </div>

              <div className="flex items-start gap-3.5 relative z-10">
                <div className="bg-[#2196F3]/10 p-2.5 rounded-full text-[#2196F3] shrink-0 mt-0.5">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    insights
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-[18px] font-semibold text-[#0b1c30]">
                    AI Insight: Impending Soil Dryness
                  </h3>
                  <p className="text-[14px] text-[#42493e] mt-1 max-w-2xl leading-relaxed">
                    {sequenceExecuted
                      ? 'Drip Line Sequence Initiated: Autonomous valves in Sector Alpha-1 are pre-hydrating root zones prior to high wind conditions.'
                      : 'Predictive models indicate Sector Alpha-1 will reach critical moisture deficiency in 4 hours due to sustained high winds. Suggesting early deployment of drip line irrigation sequence.'}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      id="btn-execute-sequence"
                      onClick={handleExecute}
                      disabled={sequenceExecuted}
                      className={`px-4 py-2 text-white rounded-lg text-[13px] font-mono font-medium transition-all shadow-xs cursor-pointer ${
                        sequenceExecuted
                          ? 'bg-[#006e1c] cursor-default'
                          : 'bg-[#2196F3] hover:bg-blue-600 ai-glow'
                      }`}
                    >
                      {sequenceExecuted ? 'Sequence Active ✓' : 'Execute Sequence'}
                    </button>
                    <button
                      onClick={() => setShowAiBanner(false)}
                      className="px-4 py-2 bg-white border border-[#c2c9bb] text-[#42493e] hover:text-[#0b1c30] rounded-lg text-[13px] font-mono hover:bg-[#eff4ff] transition-colors cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Active Anomalies Card */}
          <div className="bg-white rounded-xl border border-[#c2c9bb]/60 card-shadow flex flex-col min-h-[480px]">
            <div className="p-4 md:px-6 md:py-4 border-b border-[#c2c9bb]/60 flex justify-between items-center bg-[#F8FAF8] rounded-t-xl">
              <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
                Active Anomalies ({filteredAnomalies.length})
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setFilterSeverity((prev) =>
                      prev === 'all' ? 'critical' : prev === 'critical' ? 'warning' : 'all'
                    )
                  }
                  className="text-[12px] font-mono text-[#42493e] hover:text-[#0b1c30] px-2 py-1 rounded hover:bg-[#eff4ff] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">filter_list</span>
                  <span className="capitalize">{filterSeverity}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#c2c9bb]/40">
              {filteredAnomalies.length === 0 ? (
                <div className="p-8 text-center text-[#72796e] font-mono text-[13px]">
                  No anomalies matching current filter. All telemetry parameters nominal.
                </div>
              ) : (
                filteredAnomalies.map((item) => {
                  let icon = 'warning';
                  let iconBoxClass = 'bg-amber-500/10 text-amber-700';

                  if (item.severity === 'critical') {
                    icon = 'error';
                    iconBoxClass = 'bg-[#ba1a1a]/10 text-[#ba1a1a]';
                  } else if (item.severity === 'info') {
                    icon = 'info';
                    iconBoxClass = 'bg-[#2196F3]/10 text-[#00538d]';
                  }

                  return (
                    <div
                      key={item.id}
                      className="p-4 hover:bg-[#F8FAF8] transition-colors group flex items-start gap-3.5"
                    >
                      <div className={`p-1.5 rounded-md ${iconBoxClass} mt-0.5 shrink-0`}>
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {icon}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-[15px] font-medium text-[#0b1c30] group-hover:text-[#154212] transition-colors truncate">
                            {item.title}
                          </h4>
                          <span className="text-[12px] font-mono text-[#72796e] shrink-0">
                            {item.timestamp}
                          </span>
                        </div>
                        <p className="text-[13px] text-[#42493e] mt-0.5 leading-snug">
                          {item.description}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[11px] font-mono">
                          <span className="text-[#72796e]">{item.affectedComponent}</span>
                          <button
                            onClick={() => onResolveAnomaly(item.id)}
                            className="text-[#154212] hover:text-[#006e1c] font-semibold hover:underline cursor-pointer"
                          >
                            Resolve / Dismiss
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Fleet Health & Logs */}
        <div className="lg:col-span-4 space-y-6">
          {/* Fleet Health Hardware Status */}
          <div className="bg-white rounded-xl p-5 border border-[#c2c9bb]/60 card-shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
                Fleet Health
              </h3>
              <span className="material-symbols-outlined text-[#72796e] text-[20px]">
                router
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Soil Sensors */}
              <div className="bg-[#F8FAF8] p-3 rounded-lg border border-[#c2c9bb]/50">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="material-symbols-outlined text-[20px] text-[#006e1c]">
                    grass
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#006e1c]"></div>
                </div>
                <p className="text-[11px] font-mono text-[#42493e]">Soil Sensors</p>
                <p className="text-[20px] font-bold text-[#0b1c30] mt-0.5">
                  142<span className="text-[13px] font-mono text-[#006e1c] ml-1 font-semibold">/142</span>
                </p>
              </div>

              {/* Weather Stations */}
              <div className="bg-[#F8FAF8] p-3 rounded-lg border border-[#c2c9bb]/50 border-l-2 border-l-amber-500">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="material-symbols-outlined text-[20px] text-[#42493e]">
                    storm
                  </span>
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                </div>
                <p className="text-[11px] font-mono text-[#42493e]">Weather Stns</p>
                <p className="text-[20px] font-bold text-[#0b1c30] mt-0.5">
                  11<span className="text-[13px] font-mono text-amber-600 ml-1 font-semibold">/12</span>
                </p>
              </div>

              {/* Gateways */}
              <div className="bg-[#F8FAF8] p-3 rounded-lg border border-[#c2c9bb]/50 border-l-2 border-l-[#ba1a1a]">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="material-symbols-outlined text-[20px] text-[#42493e]">
                    hub
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#ba1a1a]"></div>
                </div>
                <p className="text-[11px] font-mono text-[#42493e]">Gateways</p>
                <p className="text-[20px] font-bold text-[#0b1c30] mt-0.5">
                  3<span className="text-[13px] font-mono text-[#ba1a1a] ml-1 font-semibold">/4</span>
                </p>
              </div>

              {/* Valves */}
              <div className="bg-[#F8FAF8] p-3 rounded-lg border border-[#c2c9bb]/50">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="material-symbols-outlined text-[20px] text-[#006e1c]">
                    water_pump
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#006e1c]"></div>
                </div>
                <p className="text-[11px] font-mono text-[#42493e]">Valves</p>
                <p className="text-[20px] font-bold text-[#0b1c30] mt-0.5">
                  48<span className="text-[13px] font-mono text-[#006e1c] ml-1 font-semibold">/48</span>
                </p>
              </div>
            </div>
          </div>

          {/* Maintenance Logs */}
          <div className="bg-white rounded-xl p-5 border border-[#c2c9bb]/60 card-shadow">
            <div className="flex justify-between items-center mb-3 border-b border-[#c2c9bb]/60 pb-2.5">
              <h3 className="text-[12px] font-mono font-semibold text-[#0b1c30] uppercase tracking-wider">
                Recent Maintenance
              </h3>
            </div>

            <div className="space-y-3.5">
              {MAINTENANCE_LOGS.slice(0, 2).map((log) => (
                <div key={log.id} className="flex gap-2.5 items-start">
                  <span className="material-symbols-outlined text-[16px] text-[#72796e] mt-1 shrink-0">
                    build
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#0b1c30] truncate">{log.title}</p>
                    <p className="text-[11px] font-mono text-[#42493e] mt-0.5">
                      Tech: {log.technician} • {log.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              <button
                onClick={() => setShowAllLogsModal(true)}
                className="w-full mt-2 py-2 text-center text-[13px] font-mono font-medium text-[#154212] hover:bg-[#eff4ff] rounded-lg transition-colors cursor-pointer"
              >
                View All Logs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All Maintenance Logs Modal */}
      {showAllLogsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#c2c9bb]">
            <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">Full Maintenance History</h3>
              <button onClick={() => setShowAllLogsModal(false)} className="text-[#72796e] hover:text-[#0b1c30]">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="mt-4 space-y-3 max-h-80 overflow-y-auto">
              {MAINTENANCE_LOGS.map((log) => (
                <div key={log.id} className="p-3 bg-[#F8FAF8] rounded-xl border border-[#c2c9bb]/40 space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-semibold text-[#0b1c30]">{log.title}</span>
                    <span className="font-mono text-[#72796e] text-[11px]">{log.timestamp}</span>
                  </div>
                  <p className="text-[12px] text-[#42493e]">{log.details}</p>
                  <p className="text-[11px] font-mono text-[#154212]">Assigned: {log.technician} ({log.type})</p>
                </div>
              ))}
            </div>
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setShowAllLogsModal(false)}
                className="px-4 py-2 bg-[#154212] text-white text-[13px] font-medium rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
