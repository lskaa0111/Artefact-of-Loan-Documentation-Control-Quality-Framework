
import React, { useState } from 'react';
import { MOCK_DEALS } from '../constants';
import { Deal, DealStage } from '../types';
import { ArrowRight, Calendar, AlertTriangle, Briefcase, Filter, Search, Activity, Database, CheckCircle2, Clock } from 'lucide-react';

interface DealWorkspaceProps {
  onSelectDeal: (deal: Deal) => void;
}

const DealWorkspace: React.FC<DealWorkspaceProps> = ({ onSelectDeal }) => {
  const [filter, setFilter] = useState<'All' | 'My Queue' | 'Critical' | 'Closing Soon'>('All');

  const getFilteredDeals = () => {
    switch (filter) {
      case 'Critical':
        return MOCK_DEALS.filter(d => (d.riskScore && d.riskScore > 70) || d.riskRating.includes('4') || d.riskRating.includes('5'));
      case 'Closing Soon':
        return MOCK_DEALS.filter(d => new Date(d.expectedCloseDate) < new Date('2024-06-10'));
      case 'My Queue':
        // Simulating assigned deals
        return MOCK_DEALS.slice(0, 3);
      default:
        return MOCK_DEALS;
    }
  };

  const filteredDeals = getFilteredDeals();

  const getReadinessColor = (score: number | undefined) => {
    if (!score) return 'bg-slate-200';
    if (score >= 90) return 'bg-emerald-500';
    if (score >= 70) return 'bg-blue-500';
    if (score >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Workspace Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Pipeline</div>
             <div className="text-2xl font-black text-slate-900 mt-1">{MOCK_DEALS.length}</div>
           </div>
           <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Briefcase className="w-5 h-5" /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">At Risk / Critical</div>
             <div className="text-2xl font-black text-red-600 mt-1">{MOCK_DEALS.filter(d => d.riskScore && d.riskScore > 70).length}</div>
           </div>
           <div className="p-3 bg-red-50 rounded-xl text-red-600"><AlertTriangle className="w-5 h-5" /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ready to Fund</div>
             <div className="text-2xl font-black text-emerald-600 mt-1">{MOCK_DEALS.filter(d => d.readinessScore && d.readinessScore > 90).length}</div>
           </div>
           <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><CheckCircle2 className="w-5 h-5" /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
           <div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Cycle Time</div>
             <div className="text-2xl font-black text-slate-900 mt-1">14d</div>
           </div>
           <div className="p-3 bg-slate-50 rounded-xl text-slate-600"><Clock className="w-5 h-5" /></div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Fulfillment Queue</h2>
           <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mt-1">Prioritize by Operational Risk & Funding Deadline</p>
        </div>
        <div className="flex gap-2">
          {['All', 'My Queue', 'Critical', 'Closing Soon'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-wide ${
                filter === f 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredDeals.map((deal) => (
          <div 
            key={deal.id} 
            onClick={() => onSelectDeal(deal)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
          >
            {/* Left accent bar based on risk */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
               deal.riskScore && deal.riskScore > 70 ? 'bg-red-500' : deal.riskScore && deal.riskScore > 40 ? 'bg-orange-400' : 'bg-emerald-400'
            }`} />

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 pl-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">{deal.borrower}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                    deal.stage === 'Execution' ? 'bg-purple-100 text-purple-700' :
                    deal.stage === 'Review' ? 'bg-orange-100 text-orange-700' :
                    deal.stage === 'Booking' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {deal.stage}
                  </span>
                  {deal.riskScore && deal.riskScore > 80 && (
                     <span className="flex items-center gap-1 text-[9px] font-black text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100 uppercase animate-pulse">
                        <AlertTriangle className="w-3 h-3" /> Escalated
                     </span>
                  )}
                </div>
                
                <div className="flex flex-wrap gap-6 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-100"><Briefcase className="w-3.5 h-3.5" /> {deal.facilityType}</span>
                  <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-100 font-mono text-slate-700 font-bold">{deal.amount} {deal.currency}</span>
                  <span className={`flex items-center gap-1.5 px-2 py-1 rounded border ${
                     new Date(deal.expectedCloseDate) < new Date('2024-06-10') ? 'bg-red-50 text-red-700 border-red-100 font-bold' : 'bg-slate-50 border-slate-100'
                  }`}>
                     <Calendar className="w-3.5 h-3.5" /> Closes: {deal.expectedCloseDate}
                  </span>
                </div>
              </div>

              {/* Operational Metrics Column */}
              <div className="flex items-center gap-8 min-w-[300px]">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest flex items-center gap-1">
                        <Database className="w-3 h-3" /> Booking Readiness
                     </span>
                     <span className={`text-xs font-black ${deal.readinessScore && deal.readinessScore < 50 ? 'text-red-600' : 'text-slate-700'}`}>
                        {deal.readinessScore}%
                     </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                     <div 
                        className={`h-full ${getReadinessColor(deal.readinessScore)}`} 
                        style={{ width: `${deal.readinessScore}%` }} 
                     />
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Risk Rating</div>
                  <div className={`text-sm font-black ${
                    deal.riskRating.includes('4') || deal.riskRating.includes('5') ? 'text-red-600 bg-red-50 px-2 rounded' : 'text-slate-700'
                  }`}>{deal.riskRating}</div>
                </div>

                <div className="p-2 bg-slate-50 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all">
                   <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealWorkspace;
