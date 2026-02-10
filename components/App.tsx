
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import DealWorkspace from './components/DealWorkspace';
import DealControlTower from './components/DealControlTower';
import { Deal, UserRole, User } from './types';
import { 
  LayoutDashboard, FileText, Settings, Bell, Database, 
  ShieldCheck, Users, Search, Download, Terminal
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'workspace' | 'audit' | 'settings'>('dashboard');
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [user, setUser] = useState<User>({ id: 'U-1', name: 'John Doe', role: 'Admin' });

  const handleDealSelect = (deal: Deal) => {
    setSelectedDeal(deal);
    setCurrentView('workspace');
  };

  const renderContent = () => {
    if (selectedDeal) {
      return <DealControlTower deal={selectedDeal} onBack={() => setSelectedDeal(null)} userRole={user.role} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'workspace':
        return <DealWorkspace onSelectDeal={handleDealSelect} />;
      case 'audit':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border animate-in slide-in-from-bottom-4">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-slate-400" /> System Audit Trail (Table: Activities)
            </h2>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div className="flex gap-4 items-center">
                    <span className="text-xs font-mono text-slate-400">2024-05-29 14:0{i}</span>
                    <span className="text-sm font-semibold text-slate-700">User_{i} executed action: UPD_DEFECT</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded uppercase font-bold text-slate-500">Trace: SQL_COMMIT_SUCCESS</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-6">Simulation Settings</h2>
            <div className="space-y-6">
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tighter">Current Role (RBAC Mode)</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Admin', 'Reviewer', 'Manager'] as UserRole[]).map(r => (
                    <button 
                      key={r}
                      onClick={() => setUser(prev => ({ ...prev, role: r }))}
                      className={`py-2 text-xs font-bold rounded-md border transition-all ${user.role === r ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center text-sm text-slate-500">
                <span>Database Instance: <b>Local_SQLite_Sim_v1</b></span>
                <button className="text-red-600 font-bold hover:underline">Wipe Local DB</button>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#fbfcfd]">
      {/* Streamlit-Style Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-200 flex-shrink-0 hidden md:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 font-black text-xl tracking-tighter text-slate-900 leading-tight">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex-shrink-0 flex items-center justify-center">
              <Database className="w-6 h-6 text-blue-400" />
            </div>
            Christopher Lam Demo Artefact
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mt-2 leading-relaxed">
            Loan Documentation Control & Quality Framework
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase px-4 py-2">Analytics</div>
          <button 
            onClick={() => { setSelectedDeal(null); setCurrentView('dashboard'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${currentView === 'dashboard' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            MI Dashboard
          </button>
          
          <div className="text-[10px] font-bold text-slate-400 uppercase px-4 py-2 mt-4">Fulfillment</div>
          <button 
            onClick={() => { setSelectedDeal(null); setCurrentView('workspace'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${currentView === 'workspace' && !selectedDeal ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <FileText className="w-4 h-4" />
            Deal Workspace
          </button>

          <div className="text-[10px] font-bold text-slate-400 uppercase px-4 py-2 mt-4">Governance</div>
          <button 
            onClick={() => { setSelectedDeal(null); setCurrentView('audit'); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${currentView === 'audit' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <ShieldCheck className="w-4 h-4" />
            Audit Trails
          </button>
        </nav>

        <div className="p-6 mt-auto border-t border-slate-100 bg-slate-50/50">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700 border-2 border-white shadow-sm">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-bold text-slate-900 truncate">{user.name}</div>
                <div className="text-[10px] font-black uppercase text-blue-600 tracking-tighter">{user.role} Account</div>
              </div>
           </div>
          <button 
            onClick={() => { setSelectedDeal(null); setCurrentView('settings'); }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[11px] font-bold text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm border border-transparent hover:border-slate-200 transition-all"
          >
            <Settings className="w-4 h-4" />
            Operational Settings
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-20">
          <div className="flex items-center gap-6">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Query Database (Deals, Docs, Defects)..." 
                  className="pl-10 pr-4 py-1.5 bg-slate-100 border-none rounded-full text-xs w-80 focus:ring-2 focus:ring-blue-500 outline-none"
                />
             </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-600 transition-all shadow-md">
               <Download className="w-3.5 h-3.5" />
               Global CSV Export
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-[#fbfcfd] p-8">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
