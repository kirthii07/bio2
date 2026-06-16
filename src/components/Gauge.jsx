import React from 'react';
import { Activity, Thermometer, ShieldAlert, Cpu } from 'lucide-react';

// 1. Circular Gauge (P1 / P2 Pressure)
export function CircularGauge({ value, min = 0, max = 5, unit = "bar", title, status }) {
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - percentage * circumference;
  
  // Color based on status/value thresholds
  let color = "text-neon-cyan";
  let borderGlow = "stroke-neon-cyan/30";
  let badgeBg = "bg-neon-cyan/10 border-neon-cyan/40 text-neon-cyan";

  if (status === 'critical' || value > 4.0) {
    color = "text-neon-red";
    borderGlow = "stroke-neon-red/30";
    badgeBg = "bg-neon-red/10 border-neon-red/40 text-neon-red";
  } else if (status === 'warning' || value > 3.2) {
    color = "text-neon-yellow";
    borderGlow = "stroke-neon-yellow/30";
    badgeBg = "bg-neon-yellow/10 border-neon-yellow/40 text-neon-yellow";
  } else if (status === 'excellent' || (value >= 1.0 && value <= 3.0)) {
    color = "text-neon-green";
    borderGlow = "stroke-neon-green/30";
    badgeBg = "bg-neon-green/10 border-neon-green/40 text-neon-green";
  }

  return (
    <div className="glass-panel p-4 flex flex-col items-center justify-between h-full relative overflow-hidden tech-border shadow-inner-glow bg-biovolt-glass">
      {/* Visual background elements */}
      <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
        SYS_TELE_P{title.includes('P1') ? '1' : '2'}
      </div>

      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase w-full text-left">
        {title}
      </span>

      <div className="relative my-3 flex items-center justify-center">
        {/* Outer Telemetry Ring */}
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="3.5"
            fill="transparent"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            className={`${color} ${borderGlow} transition-all duration-500 ease-out`}
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Text readout */}
        <div className="absolute flex flex-col items-center">
          <span className="text-xl font-bold font-mono tracking-tight text-white glow-text-cyan">
            {value.toFixed(2)}
          </span>
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">
            {unit}
          </span>
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-1 pt-2 border-t border-slate-900">
        <span className="text-[8px] font-mono text-slate-500 tracking-widest uppercase">
          OPERATIONAL STATE
        </span>
        <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border tracking-wider uppercase font-bold ${badgeBg}`}>
          {status ? status : (value > 3.2 ? 'ALERT_HIGH' : 'NORMAL')}
        </span>
      </div>
    </div>
  );
}

// 2. pH Radial Gauge (Safe range indicator)
export function pHGauge({ value }) {
  // pH range is typically 0-14. Optimal range for anaerobic digestion is 6.5 to 7.8.
  const percentage = Math.min(Math.max((value - 0) / 14, 0), 1);
  
  // Safe zone markers
  const safeMinPct = 6.5 / 14;
  const safeMaxPct = 7.8 / 14;
  
  // Semi-circle configuration (rotate from -210deg to 30deg)
  const angle = percentage * 240 - 120; // in degrees

  const isSafe = value >= 6.5 && value <= 7.8;
  const statusColor = isSafe ? "text-neon-green" : (value < 6.0 || value > 8.5 ? "text-neon-red animate-pulse" : "text-neon-yellow");
  const statusBg = isSafe ? "bg-neon-green/10 border-neon-green/30" : "bg-red-950/20 border-neon-red/40";

  return (
    <div className="glass-panel p-4 flex flex-col items-center justify-between h-full relative overflow-hidden tech-border shadow-inner-glow bg-biovolt-glass">
      <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
        SYS_TELE_PH
      </div>

      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase w-full text-left">
        pH monitoring
      </span>

      <div className="relative w-full h-24 flex items-center justify-center mt-3 overflow-hidden">
        {/* Semi-Circle dial */}
        <div className="absolute top-6 w-28 h-28 rounded-full border-4 border-slate-800 border-b-transparent relative">
          
          {/* Safe Range visual band overlay */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-neon-green/30 border-r-neon-green/30 rotate-[10deg] pointer-events-none" />

          {/* Dial Pointer */}
          <div 
            className="absolute top-1/2 left-1/2 w-1 h-12 bg-gradient-to-t from-transparent to-neon-green origin-[50%_100%] transition-transform duration-500 ease-out"
            style={{ 
              transform: `translate(-50%, -100%) rotate(${angle}deg)`,
              borderTopLeftRadius: '2px',
              borderTopRightRadius: '2px'
            }}
          />
        </div>

        {/* Digital Readout */}
        <div className="absolute bottom-1 text-center">
          <span className={`text-xl font-bold font-mono tracking-tight text-white`}>
            {value.toFixed(2)}
          </span>
          <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">
            ACIDITY INDEX
          </p>
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-1 pt-2 border-t border-slate-900">
        <span className="text-[8px] font-mono text-slate-500 tracking-widest">
          SAFE ZONE [6.5 - 7.8]
        </span>
        <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border tracking-wider uppercase font-bold ${statusColor} ${statusBg}`}>
          {isSafe ? 'OPTIMAL' : 'CRITICAL_DRIFT'}
        </span>
      </div>
    </div>
  );
}

// 3. Thermometer Gauge
export function TemperatureGauge({ value }) {
  // Digester temp should ideally be around 37.5 C (Mesophilic range is 35-40 C)
  const minTemp = 10;
  const maxTemp = 60;
  const percentage = Math.min(Math.max((value - minTemp) / (maxTemp - minTemp), 0), 1);

  // Status mapping
  const isOptimal = value >= 35 && value <= 40;
  let statusColor = "bg-neon-cyan";
  let statusText = "STABLE";
  let textClass = "text-neon-cyan";
  let badgeClass = "bg-neon-cyan/10 border-neon-cyan/40 text-neon-cyan";

  if (value > 42) {
    statusColor = "bg-neon-red animate-pulse";
    statusText = "OVERHEATED";
    textClass = "text-neon-red";
    badgeClass = "bg-neon-red/10 border-neon-red/40 text-neon-red";
  } else if (value < 30) {
    statusColor = "bg-neon-yellow";
    statusText = "UNDERCOOL";
    textClass = "text-neon-yellow";
    badgeClass = "bg-neon-yellow/10 border-neon-yellow/40 text-neon-yellow";
  } else if (isOptimal) {
    statusColor = "bg-neon-green";
    statusText = "MESOPHILIC";
    textClass = "text-neon-green";
    badgeClass = "bg-neon-green/10 border-neon-green/40 text-neon-green";
  }

  return (
    <div className="glass-panel p-4 flex flex-col items-center justify-between h-full relative overflow-hidden tech-border shadow-inner-glow bg-biovolt-glass">
      <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
        SYS_TELE_TEMP
      </div>

      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase w-full text-left">
        Temperature Monitoring
      </span>

      <div className="w-full flex items-center justify-center gap-6 my-2">
        {/* Thermometer scale visualization */}
        <div className="relative flex items-center">
          {/* Outer column */}
          <div className="w-4 h-28 bg-slate-900 border border-slate-800 rounded-full p-0.5 flex flex-col justify-end overflow-hidden">
            <div 
              className={`w-full rounded-full transition-all duration-700 ease-out ${statusColor}`}
              style={{ height: `${percentage * 100}%` }}
            />
          </div>
          
          {/* Scale ticks */}
          <div className="flex flex-col justify-between h-28 pl-2 font-mono text-[7px] text-slate-500 select-none">
            <span>60°C -</span>
            <span>40°C -</span>
            <span>20°C -</span>
            <span>0°C -</span>
          </div>
        </div>

        {/* Digital Readout */}
        <div className="flex flex-col items-center justify-center bg-slate-950/40 p-3 border border-slate-900/60 rounded">
          <Thermometer className={`w-5 h-5 mb-1 ${textClass}`} />
          <span className="text-xl font-bold font-mono tracking-tight text-white">
            {value.toFixed(1)}°C
          </span>
          <span className="text-[7.5px] font-mono text-slate-500 tracking-widest mt-0.5 uppercase">
            CORE TEMP
          </span>
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-1 pt-2 border-t border-slate-900">
        <span className="text-[8px] font-mono text-slate-500 tracking-widest">
          THERMOMETER MATRIX
        </span>
        <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border tracking-wider uppercase font-bold ${badgeClass}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
}

// 4. Methane Purity progress ring
export function MethaneGauge({ value }) {
  // Optimal CH4 purity is > 60%. Above 75% is excellent.
  const percentage = Math.min(Math.max(value / 100, 0), 1);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - percentage * circumference;

  let color = "text-neon-cyan";
  let borderGlow = "stroke-neon-cyan/20";
  let textClass = "text-neon-cyan";
  let statusBadge = "bg-neon-cyan/10 border-neon-cyan/40 text-neon-cyan";
  let statusText = "NOMINAL";

  if (value < 50) {
    color = "text-neon-red animate-pulse";
    borderGlow = "stroke-neon-red/20";
    textClass = "text-neon-red";
    statusBadge = "bg-neon-red/10 border-neon-red/40 text-neon-red";
    statusText = "LOW_PURITY";
  } else if (value >= 70) {
    color = "text-neon-green";
    borderGlow = "stroke-neon-green/20";
    textClass = "text-neon-green";
    statusBadge = "bg-neon-green/10 border-neon-green/40 text-neon-green";
    statusText = "PREMIUM_GAS";
  }

  return (
    <div className="glass-panel p-4 flex flex-col items-center justify-between h-full relative overflow-hidden tech-border shadow-inner-glow bg-biovolt-glass">
      <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
        SYS_TELE_CH4
      </div>

      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase w-full text-left">
        Methane Purity
      </span>

      <div className="relative my-3 flex items-center justify-center">
        {/* SVG Ring */}
        <svg className="w-28 h-28 transform -rotate-90">
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="3.5"
            fill="transparent"
          />
          <circle
            cx="56"
            cy="56"
            r={radius}
            className={`${color} ${borderGlow} transition-all duration-500 ease-out`}
            strokeWidth="4.5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Info inside Ring */}
        <div className="absolute flex flex-col items-center">
          <span className="text-xl font-bold font-mono text-white tracking-tight">
            {value.toFixed(1)}%
          </span>
          <span className="text-[7.5px] font-mono text-slate-500 tracking-widest mt-0.5 uppercase">
            CH₄ Fraction
          </span>
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-1 pt-2 border-t border-slate-900">
        <span className="text-[8px] font-mono text-slate-500 tracking-widest">
          BIO_METHANE PURITY
        </span>
        <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border tracking-wider uppercase font-bold ${statusBadge}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
}

// 5. Plant Health Score (AI calculated)
export function PlantHealthGauge({ value }) {
  let color = "text-neon-cyan";
  let statusText = "MODERATE";
  let statusBadge = "bg-neon-cyan/15 border-neon-cyan/40 text-neon-cyan";
  let glowEffect = "shadow-glow-cyan";

  if (value >= 85) {
    color = "text-neon-green glow-text-green";
    statusText = "EXCELLENT";
    statusBadge = "bg-neon-green/15 border-neon-green/40 text-neon-green";
    glowEffect = "shadow-glow-green";
  } else if (value < 65) {
    color = "text-neon-red glow-text-red";
    statusText = "CRITICAL";
    statusBadge = "bg-neon-red/15 border-neon-red/40 text-neon-red";
    glowEffect = "shadow-glow-red";
  }

  return (
    <div className={`glass-panel p-4 flex flex-col justify-between h-full relative overflow-hidden tech-border shadow-inner-glow bg-biovolt-glass ${glowEffect}`}>
      {/* Background cyber grid details */}
      <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
        AI_SYS_HEALTH
      </div>

      <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase w-full text-left">
        Plant Health Score
      </span>

      {/* Main Score Layout */}
      <div className="flex-1 flex items-center justify-around py-2">
        <div className="flex flex-col">
          <span className={`text-4xl font-extrabold font-mono tracking-tighter ${color}`}>
            {value.toFixed(0)}%
          </span>
          <span className="text-[8px] font-mono text-slate-400 tracking-wider uppercase mt-1 flex items-center gap-1">
            <Cpu className="w-2.5 h-2.5 text-neon-cyan animate-pulse" />
            AI TELEMETRY SYNTHESIS
          </span>
        </div>

        {/* Small graph bars showing simulation activity */}
        <div className="flex items-end gap-1.5 h-12 px-2 border-l border-slate-800">
          <div className="w-1.5 bg-neon-cyan/40 h-8 rounded-t animate-[pulse_1.2s_infinite]" />
          <div className="w-1.5 bg-neon-green h-10 rounded-t animate-[pulse_1s_infinite_0.2s]" />
          <div className="w-1.5 bg-neon-green/60 h-6 rounded-t animate-[pulse_1.5s_infinite_0.4s]" />
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-1 pt-2 border-t border-slate-900">
        <span className="text-[8px] font-mono text-slate-500 tracking-widest">
          COGNITIVE COEFFICIENT
        </span>
        <span className={`text-[8.5px] font-mono px-2.5 py-0.5 rounded border tracking-wider uppercase font-bold ${statusBadge}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
}
