import React, { useState } from 'react';

interface DiagnosticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRunFinished: () => void;
}

export const DiagnosticsModal: React.FC<DiagnosticsModalProps> = ({
  isOpen,
  onClose,
  onRunFinished,
}) => {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const startTest = () => {
    setRunning(true);
    setProgress(15);
    setLogs(['[00:01] Pinging LoRaWAN Gateways (4 nodes)...']);

    setTimeout(() => {
      setProgress(45);
      setLogs((prev) => [
        ...prev,
        '[00:02] Hub Beta telemetry timeout detected (Retrying packet #4).',
        '[00:03] 142 Capacitive Soil Probes: 142 responded (99.2% battery avg).',
      ]);
    }, 600);

    setTimeout(() => {
      setProgress(80);
      setLogs((prev) => [
        ...prev,
        '[00:04] Solenoid Valves 1-48: Line 4 pressure anomaly confirmed (42 PSI vs expected 50 PSI).',
        '[00:05] Weather Station C: Solar trickle charger efficiency at 64%.',
      ]);
    }, 1200);

    setTimeout(() => {
      setProgress(100);
      setRunning(false);
      setCompleted(true);
      setLogs((prev) => [
        ...prev,
        '[00:06] Full Diagnostic Run Complete: 1 Critical, 2 Warnings, 48 Systems Nominal.',
      ]);
      onRunFinished();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#c2c9bb]">
        <div className="flex justify-between items-center pb-4 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#154212]/10 text-[#154212] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">troubleshoot</span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-[#0b1c30]">Full Farm IoT Diagnostics</h3>
              <p className="text-[12px] text-[#42493e]">Automated probe, gateway &amp; solenoid pressure sweep</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#72796e] hover:text-[#0b1c30]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[12px] font-mono">
              <span className="text-[#42493e]">Sweep Status</span>
              <span className="font-semibold text-[#154212]">{progress}% Complete</span>
            </div>
            <div className="w-full bg-[#d3e4fe] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#154212] h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-[#0b1c30] text-[#98c7ff] font-mono text-[12px] p-3.5 rounded-xl h-44 overflow-y-auto space-y-1.5 border border-[#213145]">
            {logs.length === 0 ? (
              <p className="text-gray-400">Press 'Run Full Sweep' to initialize telemetry handshake across all field hardware.</p>
            ) : (
              logs.map((log, i) => <div key={i}>{log}</div>)
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg"
            >
              {completed ? 'Close' : 'Cancel'}
            </button>
            {!completed && (
              <button
                onClick={startTest}
                disabled={running}
                className="px-4 py-2 text-[13px] font-medium bg-[#154212] hover:bg-[#2d5a27] text-white rounded-lg shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span className={`material-symbols-outlined text-[18px] ${running ? 'animate-spin' : ''}`}>
                  refresh
                </span>
                <span>{running ? 'Diagnosing...' : 'Run Full Sweep'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
