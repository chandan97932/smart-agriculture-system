/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveTab, ActivityItem, AnomalyItem, FarmLocation, LanguageCode, Sector, UserProfile, ZoneStatus } from './types';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_ACTIVITIES,
  INITIAL_ANOMALIES,
  INITIAL_SECTORS,
  INITIAL_ZONES,
} from './data/mockData';
import { INDIAN_FARM_LOCATIONS } from './data/locations';
import { NavigationSidebar } from './components/NavigationSidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardView } from './components/DashboardView';
import { IrrigationView } from './components/IrrigationView';
import { AnalyticsView } from './components/AnalyticsView';
import { AlertsView } from './components/AlertsView';
import { MandiPricesView } from './components/MandiPricesView';

import { AddFieldModal } from './components/modals/AddFieldModal';
import { ScheduleActionModal } from './components/modals/ScheduleActionModal';
import { RunSimulationModal } from './components/modals/RunSimulationModal';
import { DiagnosticsModal } from './components/modals/DiagnosticsModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { ExportModal } from './components/modals/ExportModal';
import { SectorDetailsModal } from './components/modals/SectorDetailsModal';
import { WeatherModal } from './components/modals/WeatherModal';
import { CropDoctorView } from './components/CropDoctorView';
import { CropDiagnosisModal } from './components/modals/CropDiagnosisModal';
import { AuthModal } from './components/modals/AuthModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // User Profile & Indian Localization State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('agrismart_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_USER_PROFILE;
      }
    }
    return DEFAULT_USER_PROFILE;
  });

  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(() => {
    const savedLang = localStorage.getItem('agrismart_language') as LanguageCode;
    return savedLang || 'en-IN';
  });

  // Farm Location State (with Indian Hubs & Auto Geolocation)
  const [currentLocation, setCurrentLocation] = useState<FarmLocation>(() => {
    const savedLoc = localStorage.getItem('agrismart_location');
    if (savedLoc) {
      try {
        return JSON.parse(savedLoc);
      } catch (e) {
        return INDIAN_FARM_LOCATIONS[0];
      }
    }
    return INDIAN_FARM_LOCATIONS[0];
  });

  const handleLocationChange = (loc: FarmLocation) => {
    setCurrentLocation(loc);
    localStorage.setItem('agrismart_location', JSON.stringify(loc));
    showToast(`📍 Farm Location switched to ${loc.name} (${loc.climateZone})`);
  };

  // Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'profile' | 'switch'>('login');

  // Main state collections
  const [sectors, setSectors] = useState<Sector[]>(INITIAL_SECTORS);
  const [zones, setZones] = useState<ZoneStatus[]>(INITIAL_ZONES);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [anomalies, setAnomalies] = useState<AnomalyItem[]>(INITIAL_ANOMALIES);

  // Crop Doctor linked sector
  const [selectedCropSector, setSelectedCropSector] = useState<Sector | null>(null);

  // Simulation custom outputs
  const [simYield, setSimYield] = useState<number | undefined>(undefined);
  const [simDelta, setSimDelta] = useState<number | undefined>(undefined);

  // Modals state
  const [isAddFieldOpen, setIsAddFieldOpen] = useState(false);
  const [isScheduleActionOpen, setIsScheduleActionOpen] = useState(false);
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isWeatherOpen, setIsWeatherOpen] = useState(false);
  const [isCropDiagnosisModalOpen, setIsCropDiagnosisModalOpen] = useState(false);
  const [selectedSectorForModal, setSelectedSectorForModal] = useState<Sector | null>(null);

  // Toast notification feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Auth actions
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('agrismart_user', JSON.stringify(user));
    if (user.preferredLanguage) {
      setCurrentLanguage(user.preferredLanguage);
      localStorage.setItem('agrismart_language', user.preferredLanguage);
    }
    showToast(`Namaste ${user.name}! Switched to Kisan ID ${user.id}`);
  };

  const handleRegister = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('agrismart_user', JSON.stringify(user));
    if (user.preferredLanguage) {
      setCurrentLanguage(user.preferredLanguage);
      localStorage.setItem('agrismart_language', user.preferredLanguage);
    }
    showToast(`Welcome ${user.name}! Your Krishi profile has been created.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('agrismart_user');
    showToast('Signed out of profile. You can log in or register anytime.');
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    localStorage.setItem('agrismart_language', lang);
    if (currentUser) {
      const updated = { ...currentUser, preferredLanguage: lang };
      setCurrentUser(updated);
      localStorage.setItem('agrismart_user', JSON.stringify(updated));
    }
    showToast(`Language updated successfully.`);
  };

  const handleOpenAuth = (mode: 'login' | 'register' | 'profile' | 'switch' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  // Add Treatment to Schedule & Farm Alerts
  const handleScheduleTreatment = (treatmentTitle: string) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'sensor',
        title: treatmentTitle,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast('Treatment protocol dispatched to autonomous sprayer queue!');
  };

  const handleAddAlertAnomaly = (title: string, description: string, severity: 'critical' | 'warning' | 'info') => {
    const newAnomaly: AnomalyItem = {
      id: `anom-${Date.now()}`,
      title,
      description,
      timestamp: 'Just now',
      severity,
      status: 'active',
      affectedComponent: 'Crop Canopy Bio-Defense',
    };
    setAnomalies((prev) => [newAnomaly, ...prev]);
  };

  // Add field handler
  const handleAddField = (newSectorData: Omit<Sector, 'id'>) => {
    const newId = `sec-${Date.now()}`;
    const newSector: Sector = {
      ...newSectorData,
      id: newId,
    };
    setSectors((prev) => [...prev, newSector]);

    // Also add to zones
    const newZone: ZoneStatus = {
      id: `zone-${Date.now()}`,
      name: newSectorData.name,
      moistureLevel: newSectorData.moisture,
      valveStatus: 'Closed',
      lastWatered: 'Never (New)',
      autoSchedule: true,
    };
    setZones((prev) => [...prev, newZone]);

    // Record activity
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'user',
        title: `Registered new field: ${newSectorData.name} (${newSectorData.crop})`,
        timestamp: 'Just now',
      },
      ...prev,
    ]);

    showToast(`Successfully registered ${newSectorData.name}! IoT telemetry connected.`);
  };

  // Schedule action handler
  const handleConfirmScheduleAction = (actionDetails: string) => {
    // Update Sector 4 status to 'Optimal'
    setSectors((prev) =>
      prev.map((s) =>
        s.id === 'sec-4'
          ? {
              ...s,
              status: 'Optimal',
              ndvi: 0.68,
              description: 'Nitrogen application scheduled. Early chlorophyll recovery observed.',
              color: '#3b6934',
            }
          : s
      )
    );

    // Add activity
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'sensor',
        title: actionDetails,
        timestamp: 'Just now',
      },
      ...prev,
    ]);

    showToast('Nutrient treatment dispatched to drone fleet!');
  };

  // Toggle zone valve
  const handleToggleValve = (zoneId: string) => {
    setZones((prev) =>
      prev.map((z) => {
        if (z.id === zoneId) {
          const isNowOpen = z.valveStatus !== 'Open';
          return {
            ...z,
            valveStatus: isNowOpen ? 'Open' : 'Closed',
            lastWatered: isNowOpen ? 'Active (now)' : 'Just closed',
            moistureLevel: isNowOpen ? Math.min(z.moistureLevel + 12, 95) : z.moistureLevel,
          };
        }
        return z;
      })
    );
  };

  // Start manual watering
  const handleStartManualWatering = (zoneId: string, duration: number) => {
    setZones((prev) =>
      prev.map((z) =>
        z.id === zoneId
          ? {
              ...z,
              valveStatus: 'Open',
              moistureLevel: Math.min(z.moistureLevel + 15, 88),
              lastWatered: `Watering (${duration}m timer)`,
            }
          : z
      )
    );

    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'irrigation',
        title: `Manual watering started for Zone (${duration} mins)`,
        timestamp: 'Just now',
      },
      ...prev,
    ]);

    showToast(`Irrigation started for ${duration} minutes.`);
  };

  // Run AI simulation finished
  const handleSimulationResult = (result: {
    yieldEst: number;
    deltaPercent: number;
    summary: string;
  }) => {
    setSimYield(result.yieldEst);
    setSimDelta(result.deltaPercent);

    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'sensor',
        title: `AI Simulation: Projected ${result.yieldEst.toLocaleString()} Tons (+${result.deltaPercent}%)`,
        timestamp: 'Just now',
      },
      ...prev,
    ]);

    showToast('AI Simulation model calculation applied!');
  };

  // Diagnostics complete
  const handleDiagnosticsComplete = () => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'sensor',
        title: 'Full Hardware & Solenoid diagnostics sweep completed',
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast('Diagnostics routine completed. 48/48 Solenoids tested.');
  };

  // Resolve Anomaly
  const handleResolveAnomaly = (id: string) => {
    setAnomalies((prev) => prev.filter((a) => a.id !== id));
    showToast('Anomaly dismissed / marked resolved.');
  };

  // Execute Drip Sequence from Alerts Banner
  const handleExecuteDripSequence = () => {
    setZones((prev) =>
      prev.map((z) => ({
        ...z,
        valveStatus: 'Open',
        moistureLevel: Math.min(z.moistureLevel + 8, 90),
      }))
    );
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'irrigation',
        title: 'Impending soil dryness drip protocol initiated across Sector Alpha-1',
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast('Autonomous Drip Sequence engaged across all nodes.');
  };

  // Filtered lists if search query is active
  const unreadAlertsCount = anomalies.length;

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAF8] text-[#0b1c30]">
      {/* Side Navigation Bar (Desktop) */}
      <NavigationSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadAlertsCount={unreadAlertsCount}
        onOpenAddField={() => setIsAddFieldOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSupport={() =>
          showToast('Kisan Call Center: 1800-180-1551 (Toll-Free) or AI Krishi Agronomist 24/7.')
        }
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        currentLanguage={currentLanguage}
        currentLocation={currentLocation}
      />

      {/* Main Content View Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <TopHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          unreadAlertsCount={unreadAlertsCount}
          onOpenWeatherModal={() => setIsWeatherOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          currentUser={currentUser}
          onOpenAuth={handleOpenAuth}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
        />

        {/* Dynamic Canvas Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-[1440px] mx-auto">
            {/* Search Match Banner if user is searching */}
            {searchQuery && (
              <div className="mb-4 p-3 bg-[#eff4ff] border border-[#c2c9bb] rounded-xl flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#154212] text-[18px]">
                    filter_alt
                  </span>
                  <span>
                    Filtering active view for: <strong className="text-[#154212]">"{searchQuery}"</strong>
                  </span>
                </div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[#ba1a1a] hover:underline font-mono"
                >
                  Clear Filter
                </button>
              </div>
            )}

            {/* View Switcher matching the reference screens + Crop Doctor AI */}
            {activeTab === 'dashboard' && (
              <DashboardView
                sectors={sectors}
                activities={activities}
                currentLocation={currentLocation}
                onSelectSector={(sec) => setSelectedSectorForModal(sec)}
                onScheduleAction={() => setIsScheduleActionOpen(true)}
                onOpenExport={() => setIsExportOpen(true)}
                onNavigateToTab={(tab) => setActiveTab(tab)}
                onOpenWeatherModal={() => setIsWeatherOpen(true)}
              />
            )}

            {activeTab === 'mandi-prices' && (
              <MandiPricesView
                currentLocation={currentLocation}
                currentLanguage={currentLanguage}
                onOpenWeatherModal={() => setIsWeatherOpen(true)}
              />
            )}

            {activeTab === 'crop-doctor' && (
              <CropDoctorView
                sectors={sectors}
                onScheduleTreatment={handleScheduleTreatment}
                onAddAlertAnomaly={handleAddAlertAnomaly}
                initialSector={selectedCropSector}
              />
            )}

            {activeTab === 'irrigation' && (
              <IrrigationView
                zones={zones}
                onToggleValve={handleToggleValve}
                onStartManualWatering={handleStartManualWatering}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView
                onOpenSimulation={() => setIsSimulationOpen(true)}
                onOpenExport={() => setIsExportOpen(true)}
                customSimulationYield={simYield}
                customDeltaPercent={simDelta}
              />
            )}

            {activeTab === 'alerts' && (
              <AlertsView
                anomalies={anomalies}
                onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
                onOpenExport={() => setIsExportOpen(true)}
                onExecuteDripSequence={handleExecuteDripSequence}
                onResolveAnomaly={handleResolveAnomaly}
              />
            )}
          </div>
        </main>
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0b1c30] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-[#213145] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <span className="material-symbols-outlined text-[#94f990] text-[20px]">
            check_circle
          </span>
          <span className="text-[13px] font-medium">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-gray-400 hover:text-white ml-2"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}

      {/* Indian User Registration, Login & Profile Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        currentUser={currentUser}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onLanguageChange={handleLanguageChange}
      />

      {/* Modals */}
      <AddFieldModal
        isOpen={isAddFieldOpen}
        onClose={() => setIsAddFieldOpen(false)}
        onAddField={handleAddField}
      />

      <ScheduleActionModal
        isOpen={isScheduleActionOpen}
        onClose={() => setIsScheduleActionOpen(false)}
        onConfirm={handleConfirmScheduleAction}
      />

      <RunSimulationModal
        isOpen={isSimulationOpen}
        onClose={() => setIsSimulationOpen(false)}
        onRunSimulation={handleSimulationResult}
      />

      <DiagnosticsModal
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
        onRunFinished={handleDiagnosticsComplete}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        dataTypeName={
          activeTab === 'analytics'
            ? 'Crop Yield Forecasts & Soil N-P-K Readings'
            : activeTab === 'irrigation'
            ? 'Water Consumption & Valve Logs'
            : activeTab === 'alerts'
            ? 'System Anomalies & Diagnostic Sweep Logs'
            : 'Farm Overview Telemetry & NDVI Records'
        }
      />

      <SectorDetailsModal
        sector={selectedSectorForModal}
        onClose={() => setSelectedSectorForModal(null)}
        onNavigateToIrrigation={() => setActiveTab('irrigation')}
        onNavigateToDoctor={(sec) => {
          setSelectedCropSector(sec);
          setActiveTab('crop-doctor');
        }}
      />

      <CropDiagnosisModal
        isOpen={isCropDiagnosisModalOpen}
        onClose={() => setIsCropDiagnosisModalOpen(false)}
        initialSector={selectedCropSector}
        onScheduleTreatment={handleScheduleTreatment}
      />

      <WeatherModal
        isOpen={isWeatherOpen}
        onClose={() => setIsWeatherOpen(false)}
        currentLocation={currentLocation}
        onLocationChange={handleLocationChange}
      />
    </div>
  );
}
