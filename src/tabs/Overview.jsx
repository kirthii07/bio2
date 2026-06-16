import React from 'react';
import { CircularGauge, pHGauge, TemperatureGauge, MethaneGauge, PlantHealthGauge } from '../components/Gauge';
import DigitalTwin from '../components/DigitalTwin';
import { Zap, Activity, ShieldCheck, Flame } from 'lucide-react';

export default function Overview({ telemetry }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-full w-full overflow-hidden p-1 select-none">
      
      {/* Left Pane (3/5 width): Hero + 3D Twin */}
      <div className="lg:col-span-3 flex flex-col gap-4 h-full min-h-0">
        
        {/* Hero Card: Today's Biogas Production */}
        <div className="glass-panel p-4 flex items-center justify-between relative overflow-hidden tech-border bg-gradient-to-r from-biovolt-glass to-slate-900/40 shadow-glow-green border-neon-green/30 shrink-0 h-28">
          {/* Cyberpunk matrix dots background overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(0,255,157,0.05)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="p-3.5 rounded-full bg-slate-950/80 border border-neon-green/40 shadow-glow-green">
              <Flame className="w-6 h-6 text-neon-green animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
                TODAY'S BIOGAS PRODUCTION
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-3xl font-extrabold text-white tracking-tighter glow-text-green font-mono">
                  23.49 m³
                </span>
                <span className="text-xs font-bold font-mono text-neon-green bg-neon-green/10 border border-neon-green/30 px-1.5 py-0.5 rounded tracking-wide animate-pulse">
                  +14%
                </span>
              </div>
            </div>
          </div>

          <div className="text-right font-mono relative z-10">
            <span className="text-[8px] text-slate-500 tracking-widest uppercase block mb-1">
              SYSTEM EFFICIENCY COEFFICIENT
            </span>
            <div className="flex items-center gap-2 justify-end text-neon-cyan font-bold text-sm">
              <Zap className="w-4 h-4 text-neon-cyan animate-pulse" />
              <span>OPTIMAL</span>
            </div>
            <p className="text-[7.5px] text-slate-500 uppercase mt-0.5 tracking-wider">
              Feedstock Machine Online
            </p>
          </div>

          {/* Decorative neon green scanner line */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent animate-pulse" />
        </div>

        {/* 3D Digital Twin */}
        <div className="flex-1 min-h-0">
          <DigitalTwin telemetry={telemetry} />
        </div>

      </div>

      {/* Right Pane (2/5 width): 3x2 Gauges Grid */}
      <div className="lg:col-span-2 grid grid-cols-2 grid-rows-3 gap-4 h-full min-h-0">
        
        {/* P1 Pressure Gauge */}
        <CircularGauge 
          value={telemetry.p1} 
          min={0} 
          max={5} 
          unit="bar" 
          title="P1 pressure [reactor]" 
          status={telemetry.p1 > 3.8 ? 'critical' : (telemetry.p1 > 3.2 ? 'warning' : 'excellent')}
        />

        {/* P2 Pressure Gauge */}
        <CircularGauge 
          value={telemetry.p2} 
          min={0} 
          max={5} 
          unit="bar" 
          title="P2 pressure [dome]" 
          status={telemetry.p2 > 4.2 ? 'critical' : (telemetry.p2 > 3.0 ? 'warning' : 'normal')}
        />

        {/* pH Monitoring Gauge */}
        <pHGauge value={telemetry.ph} />

        {/* Temperature Gauge */}
        <TemperatureGauge value={telemetry.temperature} />

        {/* Methane Purity Gauge */}
        <MethaneGauge value={telemetry.methane} />

        {/* Plant Health Score */}
        <PlantHealthGauge value={telemetry.plantHealth} />

      </div>

    </div>
  );
}
