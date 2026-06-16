import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Cpu, ShieldAlert, Leaf, Zap, Globe, Trash2, Home, Lock } from 'lucide-react';

// Mock data for graphs
const graphData = {
  hourly: Array.from({ length: 24 }, (_, i) => ({
    name: `${i}:00`,
    actual: 20 + Math.sin(i/3) * 3 + Math.random(),
    forecast: 20 + Math.sin(i/3) * 3 + 0.5 + (Math.random() - 0.5) * 0.5,
  })),
  daily: [
    { name: 'Mon', actual: 21.4, forecast: 22.0 },
    { name: 'Tue', actual: 23.1, forecast: 22.8 },
    { name: 'Wed', actual: 22.8, forecast: 23.5 },
    { name: 'Thu', actual: 24.2, forecast: 24.0 },
    { name: 'Fri', actual: 23.5, forecast: 24.2 },
    { name: 'Sat', actual: 25.1, forecast: 24.9 },
    { name: 'Sun', actual: 23.49, forecast: 24.1 },
  ],
  weekly: [
    { name: 'Week 1', actual: 152.4, forecast: 155.0 },
    { name: 'Week 2', actual: 161.8, forecast: 160.0 },
    { name: 'Week 3', actual: 158.9, forecast: 162.5 },
    { name: 'Week 4', actual: 164.2, forecast: 165.0 },
  ],
  forecast: Array.from({ length: 7 }, (_, i) => ({
    name: `Day +${i+1}`,
    actual: i === 0 ? 23.49 : null, // Actual stops here
    forecast: 23.8 + Math.sin(i) * 1.5 + i * 0.4,
  }))
};

export default function Monitoring({ user }) {
  const [activeRange, setActiveRange] = useState('daily');
  const [sustainCounts, setSustainCounts] = useState({
    co2: 142.8,
    waste: 890,
    lpg: 5.2,
    households: 18,
    energy: 384
  });

  // Simulate slowly ticking up counters
  useEffect(() => {
    const interval = setInterval(() => {
      setSustainCounts(prev => ({
        co2: prev.co2 + 0.02,
        waste: prev.waste + 1,
        lpg: prev.lpg + 0.001,
        households: prev.households,
        energy: prev.energy + 0.1
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const isAdmin = user.role === 'admin';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full w-full overflow-hidden p-1 select-none">
      
      {/* Left side (2/3 width): Large Production Graph + Sustainability counters */}
      <div className="lg:col-span-2 flex flex-col gap-4 h-full min-h-0">
        
        {/* Large Production Graph */}
        <div className="glass-panel p-4 flex-1 min-h-0 flex flex-col relative tech-border bg-biovolt-glass/40">
          <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3 shrink-0">
            <div>
              <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block">
                PRODUCTION ANALYSIS NODE
              </span>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Telemetry Yield Curve vs AI Forecast
              </h3>
            </div>
            
            {/* Graph range toggles */}
            <div className="flex gap-1.5 bg-slate-950 p-1 border border-slate-800 rounded">
              {['hourly', 'daily', 'weekly', 'forecast'].map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-3 py-1 text-[8.5px] font-mono tracking-wider uppercase rounded transition-all ${
                    activeRange === range 
                      ? 'bg-neon-cyan/25 border border-neon-cyan/50 text-neon-cyan' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Graph Render Container */}
          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={graphData[activeRange]}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#00E5FF" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00FF9D" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#00FF9D" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                <XAxis 
                  dataKey="name" 
                  stroke="#475569" 
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  fontFamily="Space Mono"
                />
                <YAxis 
                  stroke="#475569" 
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  fontFamily="Space Mono"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: 'rgba(0, 229, 255, 0.4)',
                    fontSize: '9px',
                    fontFamily: 'Space Mono',
                    color: '#f8fafc',
                    borderRadius: '4px',
                    boxShadow: '0 0 10px rgba(0, 229, 255, 0.2)'
                  }}
                />
                <Legend 
                  verticalAlign="top" 
                  height={24} 
                  wrapperStyle={{ fontSize: '9px', fontFamily: 'Space Mono', marginTop: '-5px' }}
                />
                <Area 
                  type="monotone" 
                  name="Actual Yield (m³)"
                  dataKey="actual" 
                  stroke="#00E5FF" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorActual)" 
                />
                <Area 
                  type="monotone" 
                  name="AI Forecast Yield (m³)"
                  dataKey="forecast" 
                  stroke="#00FF9D" 
                  strokeWidth={2}
                  strokeDasharray={activeRange === 'forecast' ? '5 5' : undefined}
                  fillOpacity={1} 
                  fill="url(#colorForecast)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sustainability Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 shrink-0">
          
          {/* Card 1: CO2 Saved */}
          <div className="glass-panel p-3 flex flex-col justify-between border-slate-800 bg-slate-950/40 relative overflow-hidden h-20">
            <Globe className="w-3.5 h-3.5 text-neon-green absolute top-2 right-2" />
            <span className="text-[7.5px] font-mono text-slate-500 tracking-wider uppercase block">
              CO₂ saved
            </span>
            <div>
              <span className="text-sm font-bold font-mono text-white block leading-none">
                {sustainCounts.co2.toFixed(2)} kg
              </span>
              <span className="text-[7px] font-mono text-neon-green tracking-tight">+0.02/4s</span>
            </div>
          </div>

          {/* Card 2: Waste Recycled */}
          <div className="glass-panel p-3 flex flex-col justify-between border-slate-800 bg-slate-950/40 relative overflow-hidden h-20">
            <Trash2 className="w-3.5 h-3.5 text-neon-cyan absolute top-2 right-2" />
            <span className="text-[7.5px] font-mono text-slate-500 tracking-wider uppercase block">
              waste recycled
            </span>
            <div>
              <span className="text-sm font-bold font-mono text-white block leading-none">
                {sustainCounts.waste} kg
              </span>
              <span className="text-[7px] font-mono text-neon-cyan tracking-tight">+1kg/4s</span>
            </div>
          </div>

          {/* Card 3: LPG Replaced */}
          <div className="glass-panel p-3 flex flex-col justify-between border-slate-800 bg-slate-950/40 relative overflow-hidden h-20">
            <Leaf className="w-3.5 h-3.5 text-neon-yellow absolute top-2 right-2" />
            <span className="text-[7.5px] font-mono text-slate-500 tracking-wider uppercase block">
              lpg replaced
            </span>
            <div>
              <span className="text-sm font-bold font-mono text-white block leading-none">
                {sustainCounts.lpg.toFixed(3)} cylinders
              </span>
              <span className="text-[7px] font-mono text-neon-yellow tracking-tight">Eco Offset</span>
            </div>
          </div>

          {/* Card 4: Households Powered */}
          <div className="glass-panel p-3 flex flex-col justify-between border-slate-800 bg-slate-950/40 relative overflow-hidden h-20">
            <Home className="w-3.5 h-3.5 text-neon-green absolute top-2 right-2" />
            <span className="text-[7.5px] font-mono text-slate-500 tracking-wider uppercase block">
              Households Powered
            </span>
            <div>
              <span className="text-sm font-bold font-mono text-white block leading-none">
                {sustainCounts.households} units
              </span>
              <span className="text-[7px] font-mono text-neon-green tracking-tight">Grid Offset</span>
            </div>
          </div>

          {/* Card 5: Energy Generated */}
          <div className="glass-panel p-3 flex flex-col justify-between border-slate-800 bg-slate-950/40 relative overflow-hidden h-20">
            <Zap className="w-3.5 h-3.5 text-neon-cyan absolute top-2 right-2" />
            <span className="text-[7.5px] font-mono text-slate-500 tracking-wider uppercase block">
              energy generated
            </span>
            <div>
              <span className="text-sm font-bold font-mono text-white block leading-none">
                {sustainCounts.energy.toFixed(1)} kWh
              </span>
              <span className="text-[7px] font-mono text-neon-cyan tracking-tight">CHP Micro-Turbine</span>
            </div>
          </div>

        </div>
      </div>

      {/* Right side (1/3 width): AI Predictor card */}
      <div className="lg:col-span-1 flex flex-col gap-4 h-full min-h-0">
        
        {/* AI Predictor Card */}
        <div className="glass-panel p-5 flex flex-col justify-between h-full relative tech-border bg-gradient-to-b from-biovolt-glass to-slate-950 shadow-glow-cyan border-neon-cyan/20">
          
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            AI_PREDICT_SYS
          </div>

          {/* Header */}
          <div className="flex items-center gap-2 border-b border-slate-900 pb-3">
            <div className="p-1.5 rounded bg-neon-cyan/15 border border-neon-cyan/40">
              <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
            </div>
            <div>
              <h4 className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">AI Predictive Yield</h4>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Methanogenesis Forecast</p>
            </div>
          </div>

          {/* Predictions block */}
          <div className="space-y-4 my-4">
            <div className="bg-slate-950/60 p-4 border border-slate-900 rounded relative overflow-hidden">
              <span className="text-[8px] font-mono text-slate-500 tracking-widest uppercase block">
                Tomorrow's predicted yield
              </span>
              <span className="text-3xl font-extrabold font-mono text-white block mt-1 glow-text-cyan">
                26.20 m³
              </span>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-900">
                <span className="text-[8px] font-mono text-slate-500 tracking-widest">
                  ALGORITHMIC CONFIDENCE
                </span>
                <span className="text-[10px] font-mono text-neon-green font-bold bg-neon-green/10 border border-neon-green/30 px-1.5 py-0.2 rounded">
                  94% ACC
                </span>
              </div>
            </div>

            {/* AI Recommendations - Visible to ADMIN only */}
            {isAdmin ? (
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-neon-cyan tracking-widest uppercase block border-b border-slate-900 pb-1">
                  • AI FEEDSTOCK RECOMMENDATIONS
                </span>
                
                <ul className="space-y-1.5 text-[10px] font-mono text-slate-300">
                  <li className="flex items-center gap-2 bg-slate-950/40 p-2 rounded border border-slate-900 hover:border-slate-800 transition-colors">
                    <span className="text-neon-cyan font-bold">»</span>
                    <span>Add <strong className="text-white">5 kg</strong> organic waste to feedstock load</span>
                  </li>
                  <li className="flex items-center gap-2 bg-slate-950/40 p-2 rounded border border-slate-900 hover:border-slate-800 transition-colors">
                    <span className="text-neon-cyan font-bold">»</span>
                    <span>Maintain internal core temp at <strong className="text-white">37.5°C</strong></span>
                  </li>
                  <li className="flex items-center gap-2 bg-slate-950/40 p-2 rounded border border-slate-900 hover:border-slate-800 transition-colors">
                    <span className="text-neon-cyan font-bold">»</span>
                    <span>Verify scrubber gas outlet CH₄ purity values</span>
                  </li>
                </ul>
              </div>
            ) : (
              /* User padlock access block */
              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded flex flex-col items-center justify-center text-center py-6">
                <Lock className="w-5 h-5 text-slate-600 mb-2" />
                <span className="text-[8.5px] font-mono text-slate-400 tracking-wider uppercase">
                  AI RECOMMENDATIONS
                </span>
                <p className="text-[7.5px] font-mono text-slate-600 mt-1 uppercase">
                  CLASSIFIED / RESTRICTED TO SECURE_ADMIN
                </p>
              </div>
            )}
          </div>

          {/* Technical Diagnostics */}
          <div className="bg-slate-950/40 border border-slate-900 rounded p-3 text-[8.5px] font-mono text-slate-400 leading-relaxed shrink-0">
            <span className="text-white block font-bold mb-1">PREDICTION LOGS</span>
            Synthesized from 12 parallel bio-reactors using Mesophilic Neural Network (MNN) v12.4. Feedstock moisture offset: 12.8%.
          </div>

        </div>

      </div>

    </div>
  );
}
