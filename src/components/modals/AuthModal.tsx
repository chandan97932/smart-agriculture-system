import React, { useState } from 'react';
import { LanguageCode, UserProfile } from '../../types';
import { DEMO_USER_PROFILES } from '../../data/mockData';
import { SUPPORTED_LANGUAGES, getTranslation } from '../../data/translations';
import { INDIAN_FARM_LOCATIONS, detectCurrentGeolocation } from '../../data/locations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onRegister: (newUser: UserProfile) => void;
  onLogout: () => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  initialMode?: 'login' | 'register' | 'profile' | 'switch';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onRegister,
  onLogout,
  currentLanguage,
  onLanguageChange,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'profile' | 'switch'>(initialMode);
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('+91 ');
  const [regLocation, setRegLocation] = useState('Ludhiana, Punjab');
  const [regRole, setRegRole] = useState('Farm Owner & Precision Farmer');
  const [regFarmSize, setRegFarmSize] = useState<number>(45);
  const [regCropInput, setRegCropInput] = useState('Wheat, Basmati Rice, Mustard');
  const [regLang, setRegLang] = useState<LanguageCode>(currentLanguage);
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState('');

  // Profile Edit State
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editLocation, setEditLocation] = useState(currentUser?.farmLocation || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editRole, setEditRole] = useState(currentUser?.role || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // GPS auto-detect status
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [gpsDetectMessage, setGpsDetectMessage] = useState<string | null>(null);

  const handleAutoDetectRegLocation = async () => {
    setIsDetectingGps(true);
    setGpsDetectMessage('Detecting GPS coordinates...');
    try {
      const res = await detectCurrentGeolocation();
      setRegLocation(`${res.matchedLocation.name}`);
      setGpsDetectMessage(`📍 Found: ${res.displayName}`);
      setTimeout(() => setGpsDetectMessage(null), 3000);
    } catch (err: any) {
      setGpsDetectMessage(err.message || 'Could not fetch GPS.');
      setTimeout(() => setGpsDetectMessage(null), 4000);
    } finally {
      setIsDetectingGps(false);
    }
  };

  const handleAutoDetectEditLocation = async () => {
    setIsDetectingGps(true);
    setGpsDetectMessage('Detecting GPS coordinates...');
    try {
      const res = await detectCurrentGeolocation();
      setEditLocation(`${res.matchedLocation.name}`);
      setGpsDetectMessage(`📍 Found: ${res.displayName}`);
      setTimeout(() => setGpsDetectMessage(null), 3000);
    } catch (err: any) {
      setGpsDetectMessage(err.message || 'Could not fetch GPS.');
      setTimeout(() => setGpsDetectMessage(null), 4000);
    } finally {
      setIsDetectingGps(false);
    }
  };

  // Reset errors when mode changes
  const handleModeChange = (newMode: 'login' | 'register' | 'profile' | 'switch') => {
    setMode(newMode);
    setLoginError('');
    setRegError('');
    setSavedSuccess(false);
  };

  const handleDemoSelect = (demo: UserProfile) => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin(demo);
      onLanguageChange(demo.preferredLanguage);
      setIsLoading(false);
      onClose();
    }, 300);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      setLoginError('Please enter your registered email or phone number.');
      return;
    }
    if (!loginPassword) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      // Check if matches any demo profile
      const foundDemo = DEMO_USER_PROFILES.find(
        (u) => u.email.toLowerCase() === loginEmail.toLowerCase() || u.phone?.includes(loginEmail)
      );

      if (foundDemo) {
        onLogin(foundDemo);
        onLanguageChange(foundDemo.preferredLanguage);
      } else {
        // Create authenticated profile session
        const customUser: UserProfile = {
          id: `user-${Date.now()}`,
          name: loginEmail.split('@')[0].replace('.', ' ').toUpperCase(),
          email: loginEmail,
          phone: '+91 98765 00000',
          role: 'Registered Krishi User',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          farmLocation: 'Indian Agricultural Hub',
          farmSizeAcres: 50,
          primaryCrops: ['Wheat', 'Rice', 'Mustard'],
          preferredLanguage: currentLanguage,
          memberSince: 'Today',
        };
        onLogin(customUser);
      }
      setIsLoading(false);
      onClose();
    }, 400);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setRegError('Please enter your full name.');
      return;
    }
    if (!regEmail.trim()) {
      setRegError('Please enter an email address.');
      return;
    }
    if (regPassword.length < 4) {
      setRegError('Password must be at least 4 characters long.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const newUser: UserProfile = {
        id: `user-reg-${Date.now()}`,
        name: regName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim(),
        role: regRole,
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        farmLocation: regLocation.trim() || 'Punjab / Haryana Hub',
        farmSizeAcres: Number(regFarmSize) || 40,
        primaryCrops: regCropInput.split(',').map((c) => c.trim()).filter(Boolean),
        preferredLanguage: regLang,
        memberSince: 'Just now',
      };

      onRegister(newUser);
      onLanguageChange(regLang);
      setIsLoading(false);
      onClose();
    }, 500);
  };

  const handleSaveProfile = () => {
    if (!currentUser) return;
    const updated: UserProfile = {
      ...currentUser,
      name: editName.trim() || currentUser.name,
      farmLocation: editLocation.trim() || currentUser.farmLocation,
      phone: editPhone.trim() || currentUser.phone,
      role: editRole.trim() || currentUser.role,
    };
    onLogin(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#c2c9bb] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#eff4ff] border-b border-[#c2c9bb]/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#154212] text-white rounded-xl shadow-xs">
              <span className="material-symbols-outlined text-[22px]">account_circle</span>
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[#0b1c30]">
                {mode === 'login' && getTranslation(currentLanguage, 'login')}
                {mode === 'register' && getTranslation(currentLanguage, 'register')}
                {mode === 'profile' && getTranslation(currentLanguage, 'myProfile')}
                {mode === 'switch' && getTranslation(currentLanguage, 'switchAccount')}
              </h2>
              <p className="text-[12px] text-[#42493e]">
                {mode === 'login' && 'Access your smart farm sensors & AI agronomist'}
                {mode === 'register' && 'Create your Indian Farmer & Krishi profile'}
                {mode === 'profile' && 'Manage your farm location, crops & language'}
                {mode === 'switch' && 'Choose an Indian farmer / agronomist profile'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#72796e] hover:text-[#0b1c30] p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#c2c9bb]/40 bg-[#f8f9ff] px-6 pt-2">
          {currentUser ? (
            <>
              <button
                onClick={() => handleModeChange('profile')}
                className={`pb-2.5 px-3 text-[13px] font-medium border-b-2 transition-colors ${
                  mode === 'profile'
                    ? 'border-[#154212] text-[#154212]'
                    : 'border-transparent text-[#42493e] hover:text-[#0b1c30]'
                }`}
              >
                My Profile
              </button>
              <button
                onClick={() => handleModeChange('switch')}
                className={`pb-2.5 px-3 text-[13px] font-medium border-b-2 transition-colors ${
                  mode === 'switch'
                    ? 'border-[#154212] text-[#154212]'
                    : 'border-transparent text-[#42493e] hover:text-[#0b1c30]'
                }`}
              >
                Switch Account
              </button>
              <button
                onClick={() => handleModeChange('register')}
                className={`pb-2.5 px-3 text-[13px] font-medium border-b-2 transition-colors ${
                  mode === 'register'
                    ? 'border-[#154212] text-[#154212]'
                    : 'border-transparent text-[#42493e] hover:text-[#0b1c30]'
                }`}
              >
                + Add New User
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleModeChange('login')}
                className={`pb-2.5 px-4 text-[13px] font-medium border-b-2 transition-colors ${
                  mode === 'login'
                    ? 'border-[#154212] text-[#154212]'
                    : 'border-transparent text-[#42493e] hover:text-[#0b1c30]'
                }`}
              >
                {getTranslation(currentLanguage, 'login')}
              </button>
              <button
                onClick={() => handleModeChange('register')}
                className={`pb-2.5 px-4 text-[13px] font-medium border-b-2 transition-colors ${
                  mode === 'register'
                    ? 'border-[#154212] text-[#154212]'
                    : 'border-transparent text-[#42493e] hover:text-[#0b1c30]'
                }`}
              >
                {getTranslation(currentLanguage, 'register')}
              </button>
            </>
          )}
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(92vh-150px)] space-y-4">
          {/* LOGIN MODE */}
          {mode === 'login' && (
            <div className="space-y-4">
              {loginError && (
                <div className="p-3 bg-[#ba1a1a]/10 border border-[#ba1a1a]/30 rounded-xl text-[#ba1a1a] text-[13px] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Email / Mobile Number
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#72796e] text-[18px]">
                      mail
                    </span>
                    <input
                      type="text"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="e.g. rajesh.sharma@agrotech.in or 9876543210"
                      className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl pl-9 pr-3 py-2 text-[13px] focus:outline-hidden focus:ring-2 focus:ring-[#154212]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#72796e] text-[18px]">
                      lock
                    </span>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your security password"
                      className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl pl-9 pr-3 py-2 text-[13px] focus:outline-hidden focus:ring-2 focus:ring-[#154212]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[12px]">
                  <label className="flex items-center gap-1.5 text-[#42493e] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-[#154212] accent-[#154212]" />
                    <span>Remember this device</span>
                  </label>
                  <span className="text-[#00538d] hover:underline cursor-pointer">Forgot PIN / OTP?</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-[#154212] hover:bg-[#2d5a27] text-white font-medium rounded-xl text-[14px] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <span className="animate-spin material-symbols-outlined text-[18px]">progress_activity</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px]">login</span>
                      <span>Sign In to Krishi Dashboard</span>
                    </>
                  )}
                </button>
              </form>

              {/* 1-Click Demo Profiles */}
              <div className="pt-3 border-t border-[#c2c9bb]/60">
                <p className="text-[12px] font-semibold text-[#0b1c30] mb-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#2d5a27]">verified_user</span>
                  <span>1-Click Indian Agronomist &amp; Farmer Profiles:</span>
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {DEMO_USER_PROFILES.map((demo) => (
                    <button
                      key={demo.id}
                      onClick={() => handleDemoSelect(demo)}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-[#c2c9bb]/60 hover:border-[#154212] hover:bg-[#eff4ff] transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={demo.avatarUrl}
                          alt={demo.name}
                          className="w-8 h-8 rounded-full object-cover border border-[#c2c9bb]"
                        />
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#0b1c30] truncate group-hover:text-[#154212]">
                            {demo.name}
                          </p>
                          <p className="text-[11px] text-[#42493e] truncate">
                            {demo.role} • {demo.farmLocation}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[#00538d] bg-[#dce9ff] px-2 py-0.5 rounded-full shrink-0">
                        Quick Login
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-center pt-2 text-[12px] text-[#42493e]">
                New to AgriSmart India?{' '}
                <button
                  type="button"
                  onClick={() => handleModeChange('register')}
                  className="text-[#154212] font-semibold hover:underline"
                >
                  Register a New Khet Account
                </button>
              </div>
            </div>
          )}

          {/* REGISTER MODE */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              {regError && (
                <div className="p-3 bg-[#ba1a1a]/10 border border-[#ba1a1a]/30 rounded-xl text-[#ba1a1a] text-[13px] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{regError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Sharma"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.g. rajesh@agrotech.in"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Mobile Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono">
                      Farm Location / District
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoDetectRegLocation}
                      disabled={isDetectingGps}
                      className="text-[11px] font-semibold text-[#154212] hover:text-[#2d5a27] flex items-center gap-1 hover:underline disabled:opacity-50"
                    >
                      <span className={`material-symbols-outlined text-[13px] ${isDetectingGps ? 'animate-spin' : ''}`}>
                        {isDetectingGps ? 'sync' : 'my_location'}
                      </span>
                      <span>Auto-Detect GPS</span>
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      placeholder="e.g. Ludhiana, Punjab or Nashik, Maharashtra"
                      className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                    />
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] text-[#42493e]">
                      <span className="text-[10px] text-[#72796e] shrink-0 font-mono">Quick:</span>
                      {INDIAN_FARM_LOCATIONS.slice(0, 4).map((loc) => (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setRegLocation(loc.name)}
                          className="px-2 py-0.5 bg-white hover:bg-[#dce9ff] border border-[#c2c9bb]/60 rounded-md shrink-0 transition-colors text-[10.5px]"
                        >
                          {loc.name.split(',')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Agricultural Role
                  </label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value)}
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  >
                    <option value="Farm Owner & Precision Farmer">Farm Owner &amp; Precision Farmer</option>
                    <option value="Chief Precision Agronomist">Chief Precision Agronomist</option>
                    <option value="Krishi Vigyan Officer">Krishi Vigyan Kendra (KVK) Officer</option>
                    <option value="Soil & Irrigation Specialist">Soil &amp; Irrigation Specialist</option>
                    <option value="Drone & Satellite Recon Pilot">Drone &amp; Satellite Recon Pilot</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Farm Holding Size (Acres)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={regFarmSize}
                    onChange={(e) => setRegFarmSize(Number(e.target.value))}
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Primary Crops Cultivated
                  </label>
                  <input
                    type="text"
                    value={regCropInput}
                    onChange={(e) => setRegCropInput(e.target.value)}
                    placeholder="e.g. Sharbati Wheat, Basmati, Sarson"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Preferred Language
                  </label>
                  <select
                    value={regLang}
                    onChange={(e) => setRegLang(e.target.value as LanguageCode)}
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  >
                    {SUPPORTED_LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.flag} {l.label} ({l.nativeName})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-[#154212] hover:bg-[#2d5a27] text-white font-medium rounded-xl text-[14px] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isLoading ? (
                  <span className="animate-spin material-symbols-outlined text-[18px]">progress_activity</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
                    <span>Complete Krishi Registration</span>
                  </>
                )}
              </button>

              <div className="text-center pt-1 text-[12px] text-[#42493e]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => handleModeChange('login')}
                  className="text-[#154212] font-semibold hover:underline"
                >
                  Sign In here
                </button>
              </div>
            </form>
          )}

          {/* PROFILE / EDIT MODE */}
          {mode === 'profile' && currentUser && (
            <div className="space-y-4">
              {savedSuccess && (
                <div className="p-3 bg-[#dcfce7] border border-[#15803d]/30 rounded-xl text-[#15803d] text-[13px] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span>Farmer profile details updated successfully!</span>
                </div>
              )}

              <div className="flex items-center gap-3.5 p-3.5 bg-[#eff4ff] rounded-2xl border border-[#c2c9bb]/60">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#154212] shadow-xs"
                />
                <div>
                  <h3 className="text-[16px] font-bold text-[#0b1c30]">{currentUser.name}</h3>
                  <p className="text-[12px] text-[#2d5a27] font-medium">{currentUser.role}</p>
                  <p className="text-[11px] text-[#42493e]">{currentUser.farmLocation} • Member: {currentUser.memberSince || '2024'}</p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Farmer Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono">
                        Farm Location / State
                      </label>
                      <button
                        type="button"
                        onClick={handleAutoDetectEditLocation}
                        disabled={isDetectingGps}
                        className="text-[11px] font-semibold text-[#154212] hover:text-[#2d5a27] flex items-center gap-1 hover:underline disabled:opacity-50"
                      >
                        <span className={`material-symbols-outlined text-[13px] ${isDetectingGps ? 'animate-spin' : ''}`}>
                          {isDetectingGps ? 'sync' : 'my_location'}
                        </span>
                        <span>Auto-Detect GPS</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c9bb] rounded-xl px-3 py-2 text-[13px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#42493e] uppercase font-mono mb-1">
                    Active System Language
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SUPPORTED_LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => onLanguageChange(l.code)}
                        className={`p-2 rounded-xl text-left border transition-all text-[12px] ${
                          currentLanguage === l.code
                            ? 'border-[#154212] bg-[#dce9ff] font-bold text-[#0b1c30]'
                            : 'border-[#c2c9bb]/60 bg-white hover:bg-[#f8f9ff] text-[#42493e]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span>{l.flag}</span>
                          <span className="truncate">{l.nativeName}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      onClose();
                    }}
                    className="px-4 py-2 border border-[#ba1a1a]/40 text-[#ba1a1a] hover:bg-[#ba1a1a]/10 rounded-xl text-[13px] font-medium transition-colors flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                    <span>Sign Out</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="px-5 py-2 bg-[#154212] hover:bg-[#2d5a27] text-white rounded-xl text-[13px] font-medium shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">save</span>
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SWITCH ACCOUNT MODE */}
          {mode === 'switch' && (
            <div className="space-y-3">
              <p className="text-[12px] text-[#42493e]">
                Select an Indian Agronomist, Officer, or Farmer account to switch context instantly:
              </p>

              <div className="space-y-2">
                {DEMO_USER_PROFILES.map((demo) => {
                  const isCurrent = currentUser?.id === demo.id;
                  return (
                    <div
                      key={demo.id}
                      className={`p-3 rounded-2xl border transition-all flex items-center justify-between ${
                        isCurrent
                          ? 'border-[#154212] bg-[#eff4ff] shadow-xs'
                          : 'border-[#c2c9bb]/60 bg-white hover:border-[#154212]/50 hover:bg-[#f8f9ff]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={demo.avatarUrl}
                          alt={demo.name}
                          className="w-10 h-10 rounded-full object-cover border"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-[13px] font-bold text-[#0b1c30] truncate">{demo.name}</p>
                            {isCurrent && (
                              <span className="px-2 py-0.5 text-[10px] bg-[#154212] text-white rounded-full font-medium">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#2d5a27] font-medium truncate">{demo.role}</p>
                          <p className="text-[11px] text-[#72796e] truncate">{demo.farmLocation}</p>
                        </div>
                      </div>

                      {!isCurrent ? (
                        <button
                          onClick={() => handleDemoSelect(demo)}
                          className="px-3 py-1.5 bg-[#154212] hover:bg-[#2d5a27] text-white rounded-xl text-[12px] font-medium transition-colors shrink-0 cursor-pointer"
                        >
                          Switch
                        </button>
                      ) : (
                        <span className="material-symbols-outlined text-[20px] text-[#154212]">check_circle</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[#c2c9bb]/60 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => handleModeChange('register')}
                  className="text-[13px] font-medium text-[#154212] hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">add_circle</span>
                  <span>Register Another Account</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-1.5 bg-[#eff4ff] text-[#0b1c30] rounded-xl text-[12px] font-medium hover:bg-[#dce9ff]"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
