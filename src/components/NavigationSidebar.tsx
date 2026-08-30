import React from 'react';
import { ActiveTab, FarmLocation, LanguageCode, UserProfile } from '../types';
import { LOGO_URL } from '../data/mockData';
import { getTranslation } from '../data/translations';

interface NavigationSidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadAlertsCount: number;
  onOpenAddField: () => void;
  onOpenSettings: () => void;
  onOpenSupport: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: (mode?: 'login' | 'register' | 'profile' | 'switch') => void;
  currentLanguage: LanguageCode;
  currentLocation: FarmLocation;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  activeTab,
  setActiveTab,
  unreadAlertsCount,
  onOpenAddField,
  onOpenSettings,
  onOpenSupport,
  currentUser,
  onOpenAuth,
  currentLanguage,
  currentLocation,
}) => {
  const navItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: getTranslation(currentLanguage, 'dashboard'),
      icon: 'dashboard',
    },
    {
      id: 'mandi-prices' as ActiveTab,
      label: getTranslation(currentLanguage, 'mandiPrices') || 'Mandi Prices & Trends',
      icon: 'currency_rupee',
      badgeText: 'Live e-NAM',
    },
    {
      id: 'crop-doctor' as ActiveTab,
      label: getTranslation(currentLanguage, 'cropDoctor'),
      icon: 'psychology_alt',
      badgeText: 'AI Krishi Doc',
    },
    {
      id: 'irrigation' as ActiveTab,
      label: getTranslation(currentLanguage, 'irrigation'),
      icon: 'water_drop',
    },
    {
      id: 'analytics' as ActiveTab,
      label: getTranslation(currentLanguage, 'analytics'),
      icon: 'trending_up',
    },
    {
      id: 'alerts' as ActiveTab,
      label: getTranslation(currentLanguage, 'alerts'),
      icon: 'warning',
      badge: unreadAlertsCount,
    },
  ];

  return (
    <nav
      id="side-nav-bar"
      className="hidden md:flex flex-col h-full py-5 px-3.5 space-y-3 w-[270px] flex-shrink-0 bg-[#eff4ff] border-r border-[#c2c9bb] select-none"
    >
      {/* Brand / Hub Header */}
      <div
        className="flex items-center gap-3 px-2 py-2 cursor-pointer rounded-xl hover:bg-[#dce9ff]/60 transition-colors bg-white/70 border border-[#c2c9bb]/60 shadow-2xs"
        onClick={() => setActiveTab('dashboard')}
      >
        <img
          src={LOGO_URL}
          alt="AgriSmart AI Logo"
          className="w-10 h-10 rounded-xl object-cover shadow-sm ring-1 ring-[#c2c9bb]/60 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-[16px] font-bold leading-tight text-[#154212] truncate">
            {getTranslation(currentLanguage, 'appName')}
          </h1>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[11px] text-[#42493e] font-semibold truncate">
              📍 {currentLocation.name.split(',')[0]}
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#154212]/10 text-[#154212] font-mono font-bold shrink-0">
              {currentLocation.region}
            </span>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all text-left group ${
                isActive
                  ? 'bg-[#91f78e] text-[#00731e] font-semibold shadow-xs'
                  : 'text-[#42493e] hover:bg-[#dce9ff] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px] transition-transform duration-200 group-hover:scale-110"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="text-[13.5px] font-medium flex-1 truncate">{item.label}</span>
              {item.badgeText && (
                <span className="bg-[#154212] text-[#94f990] border border-[#94f990]/30 rounded-full px-1.5 py-0.2 text-[9px] font-mono font-bold shadow-xs">
                  {item.badgeText}
                </span>
              )}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="bg-[#ba1a1a] text-white rounded-full px-2 py-0.5 text-[10px] font-bold shadow-xs">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Farmer Profile Card & Bottom Actions */}
      <div className="pt-3 border-t border-[#c2c9bb]/60 space-y-2.5">
        {currentUser ? (
          <div
            onClick={() => onOpenAuth('profile')}
            className="p-2.5 bg-white rounded-xl border border-[#c2c9bb]/80 hover:border-[#154212] transition-all cursor-pointer group shadow-2xs"
          >
            <div className="flex items-center gap-2.5">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover border border-[#154212]/40"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-bold text-[#0b1c30] truncate group-hover:text-[#154212]">
                  {currentUser.name}
                </p>
                <p className="text-[10.5px] text-[#2d5a27] font-medium truncate">
                  {currentUser.role.split('&')[0]}
                </p>
              </div>
              <span className="material-symbols-outlined text-[16px] text-[#72796e] group-hover:text-[#154212]">
                badge
              </span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onOpenAuth('login')}
              className="w-full py-2 bg-white hover:bg-[#dce9ff] text-[#154212] border border-[#154212]/40 font-medium text-[12px] rounded-lg transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => onOpenAuth('register')}
              className="w-full py-2 bg-[#154212] hover:bg-[#2d5a27] text-white font-medium text-[12px] rounded-lg transition-colors"
            >
              Register
            </button>
          </div>
        )}

        <button
          id="btn-add-field-sidebar"
          onClick={onOpenAddField}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#2d5a27] text-white font-medium text-[13px] hover:bg-[#154212] active:scale-[0.98] transition-all shadow-xs cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]">add</span>
          <span>{getTranslation(currentLanguage, 'addField')}</span>
        </button>

        <div className="flex items-center justify-between pt-0.5 px-1 text-[11px] text-[#42493e]">
          <button
            id="btn-settings-sidebar"
            onClick={onOpenSettings}
            className="flex items-center gap-1 hover:text-[#0b1c30] transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">tune</span>
            <span>{getTranslation(currentLanguage, 'settings')}</span>
          </button>
          <button
            id="btn-support-sidebar"
            onClick={onOpenSupport}
            className="flex items-center gap-1 hover:text-[#0b1c30] transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">headset_mic</span>
            <span>Kisan Helpline</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

