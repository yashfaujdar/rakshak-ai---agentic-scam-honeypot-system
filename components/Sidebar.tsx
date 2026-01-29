
import React from 'react';
import { Shield, Map, MessageSquare, BarChart3, Info, Lock, Globe, LogOut, User } from 'lucide-react';
import { Language, UserProfile } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  user: UserProfile;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, language, setLanguage, user, onLogout }) => {
  const menuItems = [
    { id: 'detect', label: language === 'en' ? 'Scam Detector' : 'स्कैम डिटेक्टर', icon: Shield },
    { id: 'honeypot', label: language === 'en' ? 'AI Honeypot' : 'एआई हनीपॉट', icon: MessageSquare },
    { id: 'analytics', label: language === 'en' ? 'Intelligence Map' : 'इंटेलिजेंस मैप', icon: Map },
    { id: 'about', label: language === 'en' ? 'About Rakshak' : 'रक्षक के बारे में', icon: Info },
  ];

  return (
    <div className="w-64 h-screen bg-slate-950 border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800 mb-4">
        <div className="bg-red-600 p-2 rounded-lg">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">RAKSHAK <span className="text-red-500">AI</span></h1>
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Defense System</p>
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-bold text-slate-300">{language === 'en' ? 'English' : 'हिंदी'}</span>
          </div>
          <button 
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="text-[10px] font-bold bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded-lg text-slate-300 transition-colors uppercase tracking-wider"
          >
            {language === 'en' ? 'Change to Hindi' : 'English करें'}
          </button>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                ? 'bg-red-500/10 text-red-500' 
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-red-500' : 'text-slate-500 group-hover:text-slate-300'}`} />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800 space-y-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
            <User className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{user.name}</p>
            <p className="text-[10px] text-slate-500 mono">{user.phone}</p>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-500 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-3 h-3 text-green-500" />
            <span className="text-[10px] font-bold text-green-500 uppercase">Secure Link</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">Persistence active for user {user.phone.slice(-4)}</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
