
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ScamDetector from './components/ScamDetector';
import HoneypotChat from './components/HoneypotChat';
import IntelligenceDashboard from './components/IntelligenceDashboard';
import IntelligenceMap from './components/IntelligenceMap';
import { ScamDetectionResult, ScammerIntel, Language, UserProfile, AppState } from './types';
import { Shield, User as UserIcon, LogOut, Globe, Smartphone, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('detect');
  const [language, setLanguage] = useState<Language>('en');
  const [sessionData, setSessionData] = useState<{ content: string; result: ScamDetectionResult } | null>(null);
  const [finalIntel, setFinalIntel] = useState<ScammerIntel | null>(null);
  
  // Login input states
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  // Handle Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('rakshak_current_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser) as UserProfile;
      setUser(userData);
      
      const savedState = localStorage.getItem(`rakshak_state_${userData.phone}`);
      if (savedState) {
        const parsedState = JSON.parse(savedState) as AppState;
        setActiveTab(parsedState.activeTab);
        setLanguage(parsedState.language);
        setSessionData(parsedState.sessionData);
        setFinalIntel(parsedState.finalIntel);
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      const state: AppState = { activeTab, sessionData, finalIntel, language };
      localStorage.setItem(`rakshak_state_${user.phone}`, JSON.stringify(state));
    }
  }, [user, activeTab, sessionData, finalIntel, language]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput || !phoneInput) return;
    const newUser = { name: nameInput, phone: phoneInput };
    setUser(newUser);
    localStorage.setItem('rakshak_current_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('rakshak_current_user');
    resetAll();
  };

  const handleHandoff = (content: string, result: ScamDetectionResult) => {
    setSessionData({ content, result });
    setActiveTab('honeypot');
  };

  const handleFinishHoneypot = (intel: ScammerIntel) => {
    setFinalIntel(intel);
    setActiveTab('report');
  };

  const resetAll = () => {
    setSessionData(null);
    setFinalIntel(null);
    setActiveTab('detect');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 blur-[150px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full -z-10" />
        
        <div className="w-full max-w-md bg-slate-900/40 border border-slate-800 p-8 rounded-[40px] shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-500">
          <div className="text-center space-y-4 mb-8">
            <div className="inline-flex p-4 bg-red-600 rounded-3xl shadow-lg shadow-red-900/30">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">RAKSHAK AI</h1>
            <p className="text-slate-400 text-sm">Secure Identity Verification</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-2">Display Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" required
                  value={nameInput} onChange={e => setNameInput(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-red-500 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-2">Mobile Number</label>
              <div className="relative">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="tel" required
                  value={phoneInput} onChange={e => setPhoneInput(e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-red-500 outline-none transition-all"
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 group"
            >
              Initialize System <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          <p className="mt-8 text-[10px] text-center text-slate-600 uppercase font-medium tracking-widest leading-loose">
            Agentic Scam Honeypot System • v2.0 <br/> End-to-End Encryption Enabled
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        language={language} 
        setLanguage={setLanguage}
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
        
        <div className="max-w-[1400px] mx-auto">
          {activeTab === 'detect' && (
            <ScamDetector onHandoff={handleHandoff} language={language} />
          )}

          {activeTab === 'honeypot' && sessionData && (
            <HoneypotChat 
              initialContent={sessionData.content} 
              onFinish={handleFinishHoneypot} 
              language={language}
            />
          )}

          {activeTab === 'report' && finalIntel && (
            <IntelligenceDashboard intel={finalIntel} onReset={resetAll} language={language} />
          )}

          {activeTab === 'analytics' && <IntelligenceMap />}
        </div>
      </main>
    </div>
  );
};

export default App;
