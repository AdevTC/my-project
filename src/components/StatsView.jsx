// src/components/StatsView.jsx
import React, { useMemo } from 'react';
import { ArrowLeft, Users, Download, BarChart3, Trophy, PieChart, Globe } from 'lucide-react';
import { CONFEDERATIONS } from '../data/constants';

export const StatsView = ({ stats, groups, bracket, onBack, darkMode, t }) => {
  
  // --- Lógica: Estadísticas por Confederación ---
  const confedStats = useMemo(() => {
    if (!bracket) return null;

    const counts = { r16: {}, qf: {}, sf: {} };
    
    // Función auxiliar para contar
    const countTeam = (teamName, round) => {
        if(!teamName) return;
        const confed = CONFEDERATIONS[teamName] || 'Otro';
        counts[round][confed] = (counts[round][confed] || 0) + 1;
    };

    // Procesar Octavos (Equipos en r16)
    // Los equipos en r16 son los que ESTÁN en el array bracket.r16
    bracket.r16.forEach(m => {
        if(m.teamA) countTeam(m.teamA.name, 'r16');
        if(m.teamB) countTeam(m.teamB.name, 'r16');
    });

    // Procesar Cuartos
    bracket.qf.forEach(m => {
        if(m.teamA) countTeam(m.teamA.name, 'qf');
        if(m.teamB) countTeam(m.teamB.name, 'qf');
    });

    // Procesar Semis
    bracket.sf.forEach(m => {
        if(m.teamA) countTeam(m.teamA.name, 'sf');
        if(m.teamB) countTeam(m.teamB.name, 'sf');
    });

    return counts;
  }, [bracket]);

  const StatCard = ({ title, value, icon, color }) => (
    <div className={`p-6 rounded-2xl border-2 shadow-lg transition-transform hover:scale-105 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${color} text-white shadow-md`}>
          {icon}
        </div>
        <span className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          {value}
        </span>
      </div>
      <h3 className={`text-lg font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
        {title}
      </h3>
    </div>
  );

  const ConfedBar = ({ label, data, color }) => {
      if(!data) return null;
      const total = Object.values(data).reduce((a,b)=>a+b, 0);
      const sorted = Object.entries(data).sort((a,b) => b[1] - a[1]);
      
      return (
          <div className={`p-5 rounded-xl border mb-4 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}>
              <h4 className="font-bold mb-3 flex items-center gap-2 uppercase text-sm opacity-70"><Globe size={16}/> {label}</h4>
              <div className="space-y-3">
                  {sorted.map(([conf, count]) => (
                      <div key={conf} className="flex items-center gap-3 text-sm">
                          <span className="w-16 font-bold text-right opacity-60">{conf}</span>
                          <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div className={`h-full ${color}`} style={{ width: `${(count/total)*100}%` }}></div>
                          </div>
                          <span className="font-mono font-bold w-6">{count}</span>
                      </div>
                  ))}
              </div>
          </div>
      );
  };

  return (
    <div className="container mx-auto p-6 animate-fade-in max-w-5xl min-h-[80vh] flex flex-col">
      
      <div className="text-center mb-12 mt-8">
        <div className="inline-block p-4 rounded-full bg-blue-100 text-blue-600 mb-4 shadow-sm">
            <BarChart3 size={48} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">{t('statsTitle')}</h2>
        <p className="opacity-60 text-lg">{t('statsSubtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <StatCard 
          title="Visitas Totales" 
          value={stats.visits} 
          icon={<Users size={32} />} 
          color="bg-gradient-to-br from-blue-500 to-indigo-600"
        />
        <StatCard 
          title="PDFs Generados" 
          value={stats.downloads} 
          icon={<Download size={32} />} 
          color="bg-gradient-to-br from-emerald-500 to-teal-600"
        />
      </div>

      {confedStats ? (
          <div className="mb-12">
             <h3 className="text-2xl font-black mb-6 flex items-center gap-2"><PieChart /> {t('confedStats')}</h3>
             <div className="grid md:grid-cols-3 gap-6">
                 <ConfedBar label="Octavos de Final" data={confedStats.r16} color="bg-blue-500" />
                 <ConfedBar label="Cuartos de Final" data={confedStats.qf} color="bg-purple-500" />
                 <ConfedBar label="Semifinales" data={confedStats.sf} color="bg-yellow-500" />
             </div>
          </div>
      ) : (
          <div className={`p-8 rounded-2xl border text-center mb-12 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <p className="opacity-50">Simula el torneo para ver estadísticas detalladas por confederación.</p>
          </div>
      )}

      <div className={`p-8 rounded-2xl border text-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <Trophy className="mx-auto mb-4 text-yellow-500" size={40} />
        <h4 className="text-xl font-bold mb-2">¡Gracias por usar el Simulador!</h4>
        <p className="opacity-60 max-w-lg mx-auto">
          Estos datos se guardan localmente en tu dispositivo.
        </p>
      </div>

      <div className="mt-12 text-center pb-10">
        <button 
          onClick={onBack}
          className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 ${darkMode ? 'bg-white text-slate-900 hover:bg-gray-200' : 'bg-slate-900 text-white hover:bg-slate-800'} mx-auto shadow-xl`}
        >
          <ArrowLeft size={24} /> {t('back')}
        </button>
      </div>
    </div>
  );
};