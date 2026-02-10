
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
// Removed non-existent MOCK_MI_STATS
import { TEAM_CAPACITY } from '../constants';
import { TrendingDown, Clock, Activity, AlertCircle, Users, Zap, Target, ShieldCheck, Database } from 'lucide-react';

const cycleTimeData = [
  { stage: 'Approval', days: 2 },
  { stage: 'Drafting', days: 5 },
  { stage: 'Review', days: 4 },
  { stage: 'Execution', days: 3 },
  { stage: 'Filing', days: 1 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Operations Command Center</h2>
          <p className="text-sm text-slate-500 font-medium">Lending Fulfillment & Loan IQ Readiness Monitor</p>
        </div>
        <div className="flex gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-4 py-2 rounded-lg border shadow-sm">
          <Clock className="w-4 h-4" /> Global Instance: Active
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Booking Readiness</span>
            <Database className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-3xl font-black text-slate-900">84.2%</div>
          <p className="text-[10px] font-bold text-emerald-600 flex items-center mt-2 uppercase">
            <TrendingDown className="w-3 h-3 mr-1" /> +5.2% VS PREV WEEK
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Post-Close Break Rate</span>
            <AlertCircle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-3xl font-black text-slate-900">2.4%</div>
          <p className="text-[10px] font-bold text-red-500 mt-2 uppercase tracking-tighter flex items-center gap-1">
             <ShieldCheck className="w-3 h-3" /> Targeted: &lt; 2.0%
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">SLA Adherence</span>
            <Zap className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-3xl font-black text-slate-900">94.1%</div>
          <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">Portfolio Threshold: 90%</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">QA Compliance</span>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-slate-900">98.8%</div>
          <p className="text-[10px] font-bold text-emerald-600 mt-2 uppercase">Compliant Execution</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" /> Fulfillment Cycle Time: Loan IQ Handoff Path
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cycleTimeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="days" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                  {cycleTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.days > 4 ? '#ef4444' : '#0f172a'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl -mr-16 -mt-16" />
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" /> Analyst Capacity (WIP)
          </h3>
          <div className="space-y-6">
            {TEAM_CAPACITY.map((person) => (
              <div key={person.name} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-black text-slate-800 uppercase tracking-tighter">{person.name} <span className="text-[9px] font-bold text-slate-400">({person.role})</span></span>
                  <span className={`font-black ${person.wip > person.capacity ? 'text-red-500' : 'text-slate-900'}`}>{person.wip}/{person.capacity}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-700 ${person.wip > person.capacity ? 'bg-red-500 animate-pulse' : 'bg-slate-900'}`} 
                    style={{ width: `${Math.min((person.wip / person.capacity) * 100, 100)}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
             <div className="text-[10px] font-black text-blue-600 uppercase mb-2 tracking-widest">Operational Intelligence</div>
             <p className="text-[11px] text-slate-600 font-bold leading-relaxed">System identifies a backlog at 'Review' stage. Reprioritizing bandwidth to ensure Loan IQ handoff SLAs for LN-9102.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
