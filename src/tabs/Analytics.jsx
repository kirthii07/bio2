import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CloudSun, FileSpreadsheet, FileText, Download, ShieldAlert, CheckCircle2, ChevronRight } from 'lucide-react';

// Mock historical data (30 points representing days)
const historicalData = Array.from({ length: 30 }, (_, i) => {
  const baseYield = 20 + Math.sin(i / 4) * 3 + (i * 0.1);
  const ch4 = 65 + Math.sin(i / 2) * 4 + (i * 0.15);
  const temp = 36.8 + Math.cos(i / 3) * 0.8;
  const ph = 7.1 + Math.sin(i / 5) * 0.25;

  return {
    day: `D-${30 - i}`,
    yield: parseFloat(baseYield.toFixed(2)),
    methane: parseFloat(ch4.toFixed(1)),
    temp: parseFloat(temp.toFixed(1)),
    ph: parseFloat(ph.toFixed(2))
  };
});

export default function Analytics() {
  const [exporting, setExporting] = useState(null);
  const [toast, setToast] = useState(null);

  const triggerExport = (type) => {
    setExporting(type);
    
    // Simulate telemetry compile
    setTimeout(() => {
      setExporting(null);
      setToast({
        title: `EXPORT SUCCESSFUL`,
        message: `Compiled ${type.toUpperCase()} package of 1,280 telemetric packets. Download ready.`
      });

      // Clear toast after 3s
      setTimeout(() => setToast(null), 3000);
    }, 1200);
  };

  return (
    <div className="grid grid-rows-12 gap-4 h-full w-full overflow-hidden p-1 select-none relative">
      
      {/* Dynamic Action Toast Notifications */}
      {toast && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 glass-panel border-neon-green/60 px-4 py-2 bg-slate-950/95 shadow-glow-green text-neon-green flex items-center gap-2 font-mono text-[9px] tracking-wider animate-[slide-down_0.2s_ease-out]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <div>
            <strong>{toast.title}</strong>: {toast.message}
          </div>
        </div>
      )}

      {/* Row 1 (Rows span 7): Historical Yield Graph & Weather Intelligence */}
      <div className="row-span-7 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-0">
        
        {/* Large Historical Production Chart */}
        <div className="lg:col-span-3 glass-panel p-4 flex flex-col relative tech-border bg-biovolt-glass/40">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            ANALYTIC_YIELD_HIST
          </div>

          <div className="border-b border-slate-900 pb-1.5 mb-2 shrink-0">
            <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block">
              HISTORICAL TELEMETRY LOGS
            </span>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              30-Cycle Biogas Yield Output Trend (m³)
            </h3>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#64748b', fontSize: 8 }} fontFamily="Space Mono" />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 8 }} fontFamily="Space Mono" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: 'rgba(0, 229, 255, 0.4)',
                    fontSize: '9px',
                    fontFamily: 'Space Mono',
                    color: '#f8fafc',
                    borderRadius: '4px'
                  }}
                />
                <Line type="monotone" name="Gas Yield" dataKey="yield" stroke="#00E5FF" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weather Intelligence Card */}
        <div className="lg:col-span-1 glass-panel p-4 flex flex-col justify-between relative tech-border bg-gradient-to-b from-biovolt-glass to-slate-950/80 border-slate-800">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            CLIMATE_INTELLIGENCE
          </div>

          <div className="flex items-center gap-2 border-b border-slate-900 pb-2.5">
            <CloudSun className="w-5 h-5 text-neon-yellow" />
            <div>
              <span className="text-[8.5px] font-mono text-slate-400 tracking-widest uppercase block">EXTERNAL CLIMATE</span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wide">Weather Intel Node</h4>
            </div>
          </div>

          {/* Ambient specs */}
          <div className="space-y-3 my-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-900/40 p-2.5 border border-slate-900 rounded">
                <span className="text-[7.5px] font-mono text-slate-500 tracking-widest uppercase block">AMBIENT TEMP</span>
                <span className="text-base font-bold font-mono text-white block mt-0.5">31.4°C</span>
              </div>
              <div className="bg-slate-900/40 p-2.5 border border-slate-900 rounded">
                <span className="text-[7.5px] font-mono text-slate-500 tracking-widest uppercase block">HUMIDITY</span>
                <span className="text-base font-bold font-mono text-white block mt-0.5">64%</span>
              </div>
            </div>

            <div className="bg-slate-950/80 p-3 border border-slate-900 rounded">
              <span className="text-[8px] font-mono text-neon-green tracking-widest uppercase block font-semibold">
                • AI SYSTEM INSIGHTS
              </span>
              <p className="text-[10px] font-sans text-slate-300 mt-1 leading-relaxed">
                External climate is optimal. Natural heat transfer reduces mesophilic boiler load by <strong className="text-neon-cyan">14.2%</strong>.
              </p>
            </div>
          </div>

          {/* Action Export panel */}
          <div className="space-y-2 pt-2 border-t border-slate-900 shrink-0">
            <span className="text-[8px] font-mono text-slate-500 tracking-wider uppercase block">DATAPLANE CORE ACTIONS</span>
            
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => triggerExport('csv')}
                disabled={exporting}
                className="py-2 bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-neon-cyan/50 text-[8px] font-mono text-slate-300 hover:text-neon-cyan flex flex-col items-center justify-center gap-1 rounded transition-all"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{exporting === 'csv' ? 'EXPORTING...' : 'EXP_CSV'}</span>
              </button>
              
              <button
                onClick={() => triggerExport('pdf')}
                disabled={exporting}
                className="py-2 bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-neon-red/50 text-[8px] font-mono text-slate-300 hover:text-neon-red flex flex-col items-center justify-center gap-1 rounded transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{exporting === 'pdf' ? 'COMPILING...' : 'EXP_PDF'}</span>
              </button>
              
              <button
                onClick={() => triggerExport('logs')}
                disabled={exporting}
                className="py-2 bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-neon-yellow/50 text-[8px] font-mono text-slate-300 hover:text-neon-yellow flex flex-col items-center justify-center gap-1 rounded transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{exporting === 'logs' ? 'DOWNLOADING...' : 'GET_LOGS'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Row 2 (Rows span 5): Sparklines Trends for Methane, Temperature, pH */}
      <div className="row-span-5 grid grid-cols-1 md:grid-cols-3 gap-4 min-h-0">
        
        {/* Trend 1: Methane Sparkline */}
        <div className="glass-panel p-3 flex flex-col justify-between relative border-slate-800 bg-biovolt-glass/40">
          <div className="flex justify-between items-baseline border-b border-slate-900 pb-1.5 shrink-0">
            <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">
              CH₄ METHANE TREND
            </span>
            <span className="text-[10px] font-mono text-neon-cyan font-bold">AVG_68.4%</span>
          </div>

          <div className="flex-1 min-h-0 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ left: -30, right: 10, top: 5, bottom: 5 }}>
                <CartesianGrid stroke="#0f172a" vertical={false} />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 7 }} fontFamily="Space Mono" domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#00E5FF', fontSize: '8px', fontFamily: 'Space Mono' }}
                />
                <Line type="monotone" dataKey="methane" stroke="#00E5FF" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend 2: Temperature Sparkline */}
        <div className="glass-panel p-3 flex flex-col justify-between relative border-slate-800 bg-biovolt-glass/40">
          <div className="flex justify-between items-baseline border-b border-slate-900 pb-1.5 shrink-0">
            <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">
              CORE TEMP TREND
            </span>
            <span className="text-[10px] font-mono text-neon-green font-bold">AVG_37.2°C</span>
          </div>

          <div className="flex-1 min-h-0 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ left: -30, right: 10, top: 5, bottom: 5 }}>
                <CartesianGrid stroke="#0f172a" vertical={false} />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 7 }} fontFamily="Space Mono" domain={[30, 42]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#00FF9D', fontSize: '8px', fontFamily: 'Space Mono' }}
                />
                <Line type="monotone" dataKey="temp" stroke="#00FF9D" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend 3: pH Sparkline */}
        <div className="glass-panel p-3 flex flex-col justify-between relative border-slate-800 bg-biovolt-glass/40">
          <div className="flex justify-between items-baseline border-b border-slate-900 pb-1.5 shrink-0">
            <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">
              PH ACIDITY TREND
            </span>
            <span className="text-[10px] font-mono text-neon-yellow font-bold">AVG_7.23</span>
          </div>

          <div className="flex-1 min-h-0 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ left: -30, right: 10, top: 5, bottom: 5 }}>
                <CartesianGrid stroke="#0f172a" vertical={false} />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 7 }} fontFamily="Space Mono" domain={[6.0, 8.0]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#FFC107', fontSize: '8px', fontFamily: 'Space Mono' }}
                />
                <Line type="monotone" dataKey="ph" stroke="#FFC107" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
