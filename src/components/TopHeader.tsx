import React, { useState } from 'react';
import { ActiveTab, FarmLocation, LanguageCode, UserProfile } from '../types';
import { SUPPORTED_LANGUAGES, getTranslation } from '../data/translations';
import { INDIAN_FARM_LOCATIONS, detectCurrentGeolocation, searchLocations } from '../data/locations';

interface TopHeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  unreadAlertsCount: number;
  onOpenWeatherModal: () => void;
  onOpenSettings: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: (mode?: 'login' | 'register' | 'profile' | 'switch') => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentLocation: FarmLocation;
  onLocationChange: (location: FarmLocation) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  unreadAlertsCount,
  onOpenWeatherModal,
  onOpenSettings,
  currentUser,
  onOpenAuth,
  currentLanguage,
  onLanguageChange,
  currentLocation,
  onLocationChange,
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  // Location selector state
  const [locationSearch, setLocationSearch] = useState('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('All');
  const [customLocationText, setCustomLocationText] = useState('');
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);

  const currentLangObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  const navTabs: { id: ActiveTab; label: string }[] = [
    { id: 'dashboard', label: getTranslation(currentLanguage, 'dashboard') },
    { id: 'mandi-prices', label: getTranslation(currentLanguage, 'mandiPrices') || 'Mandi Prices' },
    { id: 'crop-doctor', label: getTranslation(currentLanguage, 'cropDoctor') },
    { id: 'irrigation', label: getTranslation(currentLanguage, 'irrigation') },
    { id: 'analytics', label: getTranslation(currentLanguage, 'analytics') },
    { id: 'alerts', label: getTranslation(currentLanguage, 'alerts') },
  ];

  // Filtered locations
  const filteredLocations = searchLocations(locationSearch).filter((loc) => {
    if (selectedRegionFilter === 'All') return true;
    return loc.region === selectedRegionFilter;
  });

  const handleAutoDetectGps = async () => {
    setIsDetectingGps(true);
    setGpsMessage('Detecting device GPS coordinates & nearest Mandi...');
    try {
      const result = await detectCurrentGeolocation();
      onLocationChange(result.matchedLocation);
      setGpsMessage(`📍 GPS Located: ${result.displayName}`);
      setTimeout(() => {
        setIsDetectingGps(false);
        setGpsMessage(null);
        setShowLocationDropdown(false);
      }, 1200);
    } catch (err: any) {
      setGpsMessage(err.message || 'Could not fetch GPS location.');
      setTimeout(() => {
        setIsDetectingGps(false);
        setGpsMessage(null);
      }, 3500);
    }
  };

  const handleSetCustomLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLocationText.trim()) return;

    const customLoc: FarmLocation = {
      ...currentLocation,
      id: `custom-${Date.now()}`,
      name: customLocationText.trim(),
      district: customLocationText.trim().split(',')[0],
      state: customLocationText.trim().split(',')[1]?.trim() || 'India',
      weatherTemp: 28,
      weatherCondition: 'Partly Sunny',
      humidity: 55,
      rainfallProbability: 20,
    };
    onLocationChange(customLoc);
    setCustomLocationText('');
    setShowLocationDropdown(false);
  };

  return (
    <header
      id="top-nav-bar"
      className="w-full bg-[#f8f9ff] border-b border-[#c2c9bb]/60 shadow-xs z-30 flex-shrink-0"
    >
      <div className="flex justify-between items-center px-4 md:px-6 py-3 max-w-[1440px] mx-auto">
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden text-[#42493e] hover:bg-[#dce9ff] p-1.5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {showMobileMenu ? 'close' : 'menu'}
            </span>
          </button>
          <div
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={() => setActiveTab('dashboard')}
          >
            <div className="w-8 h-8 rounded-lg bg-[#154212] flex items-center justify-center text-white shadow-xs">
              <span className="material-symbols-outlined text-[20px]">agriculture</span>
            </div>
            <div>
              <span className="text-[20px] md:text-[22px] font-bold text-[#154212] tracking-tight block leading-none">
                {getTranslation(currentLanguage, 'appName')}
              </span>
              <span className="text-[10px] font-mono text-[#72796e] hidden sm:block">
                📍 {currentLocation.name}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Search Field */}
        <div className="hidden sm:flex flex-1 max-w-md mx-4 relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#72796e] text-[20px] pointer-events-none">
            search
          </span>
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getTranslation(currentLanguage, 'searchPlaceholder')}
            className="w-full bg-white border border-[#c2c9bb] rounded-full py-1.5 pl-10 pr-4 text-[13px] text-[#0b1c30] placeholder-[#72796e] focus:outline-none focus:border-[#154212] focus:ring-2 focus:ring-[#154212]/15 transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#72796e] hover:text-[#0b1c30] text-xs font-mono"
            >
              clear
            </button>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* AI Agronomist shortcut button */}
          <button
            id="btn-header-ai-doctor"
            onClick={() => setActiveTab('crop-doctor')}
            title="AI Agronomist & Crop Disease Scanner"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#154212] text-white hover:bg-[#2d5a27] rounded-full transition-all text-[12px] font-semibold shadow-xs group cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-[#94f990] group-hover:scale-110 transition-transform">
              psychology_alt
            </span>
            <span className="hidden md:inline">AI Doctor</span>
          </button>

          {/* Location Selector Dropdown */}
          <div className="relative">
            <button
              id="btn-header-location-select"
              onClick={() => {
                setShowLocationDropdown(!showLocationDropdown);
                setShowLangDropdown(false);
                setShowUserDropdown(false);
              }}
              title="Change Farm Location / GPS Auto-detect"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#c2c9bb] bg-white hover:bg-[#eff4ff] text-[#0b1c30] text-[12px] font-medium transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px] text-[#154212]">
                location_on
              </span>
              <span className="font-semibold max-w-[100px] sm:max-w-[130px] truncate">
                {currentLocation.name.split(',')[0]}
              </span>
              <span className="text-[10px] text-[#00731e] font-mono hidden lg:inline bg-[#91f78e]/40 px-1.5 py-0.5 rounded-md font-semibold">
                {currentLocation.weatherTemp}°C
              </span>
              <span className="material-symbols-outlined text-[16px] text-[#72796e]">
                {showLocationDropdown ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {showLocationDropdown && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#c2c9bb] rounded-2xl shadow-2xl p-3.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {/* Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[#c2c9bb]/60 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#154212]">
                      pin_drop
                    </span>
                    <div>
                      <p className="text-[13px] font-bold text-[#0b1c30] leading-none">
                        Farm Location &amp; Mandi
                      </p>
                      <p className="text-[10px] text-[#72796e] mt-0.5">
                        भारतीय कृषि क्षेत्र व लाइव जीपीएस
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowLocationDropdown(false)}
                    className="p-1 text-[#72796e] hover:text-[#0b1c30] rounded-lg"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>

                {/* 1-Click GPS Auto-Detect Button */}
                <button
                  id="btn-auto-detect-gps-header"
                  onClick={handleAutoDetectGps}
                  disabled={isDetectingGps}
                  className="w-full flex items-center justify-between p-2.5 bg-gradient-to-r from-[#eff4ff] to-[#dce9ff] hover:from-[#dce9ff] hover:to-[#c2dcff] rounded-xl border border-[#00538d]/25 text-left transition-all mb-3 shadow-2xs group cursor-pointer disabled:opacity-75"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#00538d] text-white flex items-center justify-center shadow-xs">
                      {isDetectingGps ? (
                        <span className="material-symbols-outlined text-[18px] animate-spin">
                          sync
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform">
                          my_location
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-[12.5px] font-bold text-[#003b67] leading-tight">
                        {isDetectingGps ? 'Querying GPS Radar...' : 'Auto-Detect Current GPS'}
                      </p>
                      <p className="text-[10.5px] text-[#42493e] leading-tight">
                        {gpsMessage || 'Fetches live coordinates, weather & nearest APMC'}
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-[#00538d] group-hover:translate-x-0.5 transition-transform">
                    sensors
                  </span>
                </button>

                {/* Search Filter */}
                <div className="relative mb-2">
                  <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[#72796e] text-[16px]">
                    search
                  </span>
                  <input
                    type="text"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    placeholder="Search district, state, crops or mandi..."
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl py-1.5 pl-8 pr-3 text-[12px] text-[#0b1c30] placeholder-[#72796e] focus:outline-none focus:border-[#154212]"
                  />
                  {locationSearch && (
                    <button
                      onClick={() => setLocationSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#72796e] hover:text-[#0b1c30]"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Region Filter Chips */}
                <div className="flex gap-1 overflow-x-auto pb-1 mb-2 text-[11px] scrollbar-none">
                  {['All', 'North', 'West', 'Central', 'South', 'East'].map((reg) => (
                    <button
                      key={reg}
                      onClick={() => setSelectedRegionFilter(reg)}
                      className={`px-2 py-0.8 rounded-lg font-medium whitespace-nowrap transition-colors ${
                        selectedRegionFilter === reg
                          ? 'bg-[#154212] text-white'
                          : 'bg-[#eff4ff] text-[#42493e] hover:bg-[#dce9ff]'
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>

                {/* Location Cards List */}
                <div className="max-h-56 overflow-y-auto space-y-1.5 pr-0.5">
                  {filteredLocations.length === 0 ? (
                    <div className="p-4 text-center text-[12px] text-[#72796e]">
                      No matching agricultural region found. You can enter a custom location below.
                    </div>
                  ) : (
                    filteredLocations.map((loc) => {
                      const isSelected = currentLocation.id === loc.id;
                      return (
                        <div
                          key={loc.id}
                          onClick={() => {
                            onLocationChange(loc);
                            setShowLocationDropdown(false);
                          }}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer text-left ${
                            isSelected
                              ? 'bg-[#e8f5e9] border-[#154212] shadow-xs'
                              : 'bg-[#f8f9ff] border-[#c2c9bb]/60 hover:bg-[#eff4ff] hover:border-[#c2c9bb]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[13px] font-bold text-[#0b1c30] truncate">
                                  {loc.name}
                                </span>
                                <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-[#dce9ff] text-[#003b67] font-medium">
                                  {loc.region}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#42493e] truncate mt-0.5">
                                🌾 {loc.majorCrops.slice(0, 3).join(', ')}
                              </p>
                              <p className="text-[10px] text-[#72796e] truncate">
                                🏪 {loc.mandiBenchmark}
                              </p>
                            </div>
                            <div className="text-right flex flex-col items-end">
                              <span className="text-[12px] font-bold text-[#154212]">
                                {loc.weatherTemp}°C
                              </span>
                              <span className="text-[9px] text-[#72796e] whitespace-nowrap">
                                {loc.weatherCondition.split('&')[0]}
                              </span>
                              {isSelected && (
                                <span className="material-symbols-outlined text-[16px] text-[#154212] mt-0.5">
                                  check_circle
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Custom Location Input */}
                <form
                  onSubmit={handleSetCustomLocation}
                  className="mt-2.5 pt-2 border-t border-[#c2c9bb]/60 flex gap-1.5"
                >
                  <input
                    type="text"
                    value={customLocationText}
                    onChange={(e) => setCustomLocationText(e.target.value)}
                    placeholder="Or type custom city/village (e.g. Pune, MH)..."
                    className="flex-1 bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-2.5 py-1 text-[11px] text-[#0b1c30] placeholder-[#72796e]"
                  />
                  <button
                    type="submit"
                    disabled={!customLocationText.trim()}
                    className="px-3 py-1 bg-[#154212] hover:bg-[#2d5a27] disabled:opacity-50 text-white text-[11px] font-medium rounded-xl transition-colors shrink-0"
                  >
                    Set
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="btn-header-language-select"
              onClick={() => {
                setShowLangDropdown(!showLangDropdown);
                setShowLocationDropdown(false);
                setShowUserDropdown(false);
              }}
              title="Select Language / भाषा चुनें"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#c2c9bb] bg-white hover:bg-[#eff4ff] text-[#0b1c30] text-[12px] font-medium transition-colors shadow-xs"
            >
              <span className="text-[14px]">{currentLangObj.flag}</span>
              <span className="hidden sm:inline font-semibold">{currentLangObj.nativeName}</span>
              <span className="material-symbols-outlined text-[16px] text-[#72796e]">
                {showLangDropdown ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-[#c2c9bb] rounded-xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2 py-1.5 border-b border-[#c2c9bb]/60 mb-1">
                  <p className="text-[11px] font-mono uppercase font-semibold text-[#72796e]">
                    Indian Languages (भारतीय भाषाएं)
                  </p>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-1">
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setShowLangDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] transition-colors text-left ${
                        currentLanguage === lang.code
                          ? 'bg-[#dce9ff] text-[#003b67] font-bold'
                          : 'text-[#42493e] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <div>
                          <span className="block leading-tight">{lang.nativeName}</span>
                          <span className="text-[10px] text-[#72796e]">{lang.label}</span>
                        </div>
                      </div>
                      {currentLanguage === lang.code && (
                        <span className="material-symbols-outlined text-[16px] text-[#154212]">
                          check
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Notifications / Alerts button */}
          <button
            id="btn-header-alerts"
            onClick={() => setActiveTab('alerts')}
            title="System Alerts"
            className="p-2 text-[#42493e] hover:bg-[#dce9ff] rounded-full transition-colors relative group"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">
              notifications
            </span>
            {unreadAlertsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full ring-2 ring-[#f8f9ff]"></span>
            )}
          </button>

          {/* Weather indicator */}
          <button
            id="btn-header-weather"
            onClick={onOpenWeatherModal}
            title="Weather Forecast: 28°C Partly Sunny"
            className="p-2 text-[#42493e] hover:bg-[#dce9ff] rounded-full transition-colors group"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">
              cloud
            </span>
          </button>

          <div className="h-5 w-px bg-[#c2c9bb] mx-0.5 hidden sm:block"></div>

          {/* Indian User Profile / Auth Area */}
          {currentUser ? (
            <div className="relative">
              <button
                id="header-manager-avatar-btn"
                onClick={() => {
                  setShowUserDropdown(!showUserDropdown);
                  setShowLangDropdown(false);
                }}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border border-[#c2c9bb] bg-white hover:bg-[#eff4ff] transition-all cursor-pointer shadow-xs"
              >
                <img
                  id="header-manager-avatar"
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-[#154212]/40 ring-1 ring-[#154212]/20"
                />
                <div className="hidden lg:block text-left">
                  <p className="text-[12px] font-bold text-[#0b1c30] leading-none truncate max-w-[120px]">
                    {currentUser.name}
                  </p>
                  <p className="text-[10px] text-[#2d5a27] font-medium leading-none mt-0.5 truncate max-w-[120px]">
                    {currentUser.role.split('&')[0]}
                  </p>
                </div>
                <span className="material-symbols-outlined text-[16px] text-[#72796e] hidden sm:block">
                  {showUserDropdown ? 'expand_less' : 'expand_more'}
                </span>
              </button>

              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#c2c9bb] rounded-2xl shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#c2c9bb]/60">
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#154212]"
                    />
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#0b1c30] truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-[11px] text-[#2d5a27] font-medium truncate">
                        {currentUser.role}
                      </p>
                      <p className="text-[10px] text-[#72796e] truncate">
                        📍 {currentUser.farmLocation}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1 text-[13px]">
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenAuth('profile');
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[#42493e] hover:bg-[#eff4ff] hover:text-[#0b1c30] transition-colors text-left"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#154212]">
                        badge
                      </span>
                      <span>Farmer Profile Details</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenAuth('switch');
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[#42493e] hover:bg-[#eff4ff] hover:text-[#0b1c30] transition-colors text-left"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#00538d]">
                        switch_account
                      </span>
                      <span>Switch Indian User / Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenAuth('register');
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[#42493e] hover:bg-[#eff4ff] hover:text-[#0b1c30] transition-colors text-left"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#2d5a27]">
                        person_add
                      </span>
                      <span>Register New Farmer Account</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenSettings();
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[#42493e] hover:bg-[#eff4ff] hover:text-[#0b1c30] transition-colors text-left"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#72796e]">
                        tune
                      </span>
                      <span>Farm Configuration</span>
                    </button>
                    <div className="pt-1 border-t border-[#c2c9bb]/60">
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          onOpenAuth('profile');
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[#ba1a1a] hover:bg-[#ba1a1a]/10 transition-colors text-left font-medium"
                      >
                        <span className="material-symbols-outlined text-[18px]">logout</span>
                        <span>Sign Out / Switch</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3 py-1.5 text-[13px] font-medium text-[#154212] hover:bg-[#dce9ff] rounded-lg transition-colors cursor-pointer"
              >
                {getTranslation(currentLanguage, 'login')}
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-3 py-1.5 text-[13px] font-medium bg-[#154212] text-white hover:bg-[#2d5a27] rounded-lg transition-colors shadow-xs cursor-pointer"
              >
                {getTranslation(currentLanguage, 'register')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Horizontal Nav Bar */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-[#c2c9bb] bg-[#eff4ff] px-4 py-3 space-y-2.5">
          <div className="relative mb-2">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#72796e] text-[18px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={getTranslation(currentLanguage, 'searchPlaceholder')}
              className="w-full bg-white border border-[#c2c9bb] rounded-full py-1.5 pl-9 pr-3 text-[13px]"
            />
          </div>

          {currentUser && (
            <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#c2c9bb]/60">
              <div className="flex items-center gap-2.5">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover border"
                />
                <div>
                  <p className="text-[13px] font-bold text-[#0b1c30]">{currentUser.name}</p>
                  <p className="text-[11px] text-[#2d5a27]">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenAuth('switch');
                }}
                className="px-2.5 py-1 text-[11px] font-medium bg-[#dce9ff] text-[#003b67] rounded-lg"
              >
                Switch
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#91f78e] text-[#00731e] font-semibold'
                      : 'bg-white text-[#42493e] hover:bg-[#dce9ff]'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'alerts' && unreadAlertsCount > 0 && (
                    <span className="bg-[#ba1a1a] text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                      {unreadAlertsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

