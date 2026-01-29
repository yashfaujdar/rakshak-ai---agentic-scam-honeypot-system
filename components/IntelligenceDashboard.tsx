
import React from 'react';
import { ScammerIntel, ScamRiskLevel } from '../types';
import { ShieldAlert, Download, Share2, Phone, Hash, Globe, CreditCard, ChevronRight, CheckCircle } from 'lucide-react';

interface IntelligenceDashboardProps {
  intel: ScammerIntel;
  onReset: () => void;
}

const IntelligenceDashboard: React.FC<IntelligenceDashboardProps> = ({ intel, onReset }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <div className="text-center space-y-3 pb-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 mb-2">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Threat Neutralized</h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Rakshak AI has successfully wasted the scammer's time and extracted actionable intelligence. You are safe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Risk Level', value: intel.riskLevel, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Scam Type', value: intel.scamType, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Intel Captured', value: `${intel.upiIds.length + intel.phoneNumbers.length + intel.phishingUrls.length} Items`, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Security Status', value: 'Protected', color: 'text-green-500', bg: 'bg-green-500/10' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-2xl border border-slate-800 ${stat.bg}`}>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 bg-slate-950/30 flex items-center justify-between">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            Intelligence Brief
          </h3>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <section className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Hash className="w-4 h-4 text-indigo-500" /> Captured UPI IDs
              </h4>
              <div className="space-y-2">
                {intel.upiIds.length > 0 ? intel.upiIds.map((id, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="mono text-sm text-red-400">{id}</span>
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  </div>
                )) : <p className="text-sm text-slate-600 italic">No IDs detected</p>}
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-500" /> Scammer Phone Numbers
              </h4>
              <div className="space-y-2">
                {intel.phoneNumbers.length > 0 ? intel.phoneNumbers.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="mono text-sm text-red-400">{p}</span>
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  </div>
                )) : <p className="text-sm text-slate-600 italic">No phone numbers detected</p>}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" /> Phishing / Fraud Links
              </h4>
              <div className="space-y-2">
                {intel.phishingUrls.length > 0 ? intel.phishingUrls.map((url, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="mono text-sm text-red-400 truncate pr-4">{url}</span>
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  </div>
                )) : <p className="text-sm text-slate-600 italic">No URLs detected</p>}
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-yellow-500" /> Bank Account Info
              </h4>
              <div className="space-y-2">
                {intel.bankAccounts.length > 0 ? intel.bankAccounts.map((acc, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="mono text-sm text-red-400">{acc}</span>
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  </div>
                )) : <p className="text-sm text-slate-600 italic">No bank info detected</p>}
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          onClick={onReset}
          className="bg-slate-100 hover:bg-white text-slate-900 px-12 py-4 rounded-2xl font-bold transition-all shadow-xl"
        >
          Finish & Back to Safety
        </button>
      </div>
    </div>
  );
};

export default IntelligenceDashboard;
