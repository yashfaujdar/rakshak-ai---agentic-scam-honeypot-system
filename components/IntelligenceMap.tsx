
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { MOCK_TRENDS, MOCK_REGIONS } from '../constants';
import { MapPin, TrendingUp, AlertCircle, Target } from 'lucide-react';

const IntelligenceMap: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-red-500" />
            National Scam Intelligence
          </h2>
          <p className="text-slate-400">Regional trends and scam type density across the network.</p>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-xl text-red-500 text-xs font-bold flex items-center gap-2 uppercase tracking-wider">
           <AlertCircle className="w-4 h-4" /> Live Threat Level: Elevated
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-500" /> Scam Incident Trends (Monthly)
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_TRENDS}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#ef4444' }}
                />
                <Area type="monotone" dataKey="count" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-500" /> Regional Hotspots
          </h3>
          <div className="space-y-6">
            {MOCK_REGIONS.map((region, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-200 font-medium">{region.name}</span>
                  <span className="text-slate-500">{region.incidents.toLocaleString()} cases</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      region.density === 'High' ? 'bg-red-500' : 
                      region.density === 'Medium' ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${(region.incidents / 3100) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-slate-950 rounded-2xl border border-slate-800">
             <div className="text-[10px] uppercase font-bold text-slate-500 mb-2 tracking-widest">Most Used Method</div>
             <p className="text-xl font-bold text-red-500">UPI Collect Requests</p>
             <p className="text-xs text-slate-400 mt-1">Growth: +24% from last month</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl overflow-x-auto">
         <h3 className="text-lg font-bold text-white mb-6">Threat Summary Table</h3>
         <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-xs uppercase tracking-widest font-bold">
                <th className="pb-4 px-4">Attack Type</th>
                <th className="pb-4 px-4">Severity</th>
                <th className="pb-4 px-4">Primary Target</th>
                <th className="pb-4 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { type: 'UPI Payment Link', severity: 'Critical', target: 'Retail Users', status: 'Rising' },
                { type: 'Fake Bank KYC', severity: 'High', target: 'Elderly', status: 'Persistent' },
                { type: 'Remote Access Tool', severity: 'Critical', target: 'Corporate Employees', status: 'Emerging' },
                { type: 'Lottery/Prize SMS', severity: 'Medium', target: 'General Public', status: 'Declining' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 text-slate-200 font-medium">{row.type}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      row.severity === 'Critical' ? 'bg-red-500/20 text-red-500' : 'bg-orange-500/20 text-orange-500'
                    }`}>
                      {row.severity}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-400">{row.target}</td>
                  <td className="py-4 px-4 font-medium text-slate-300">{row.status}</td>
                </tr>
              ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default IntelligenceMap;
