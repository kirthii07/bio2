import React, { useState, useEffect, useRef } from 'react';
import { X, Activity, Cpu, Zap, Thermometer, Droplets, Wind, Gauge } from 'lucide-react';

/* ─────────────────────────────────────────────────────────────────────────────
   PLANT SCHEMATIC  –  Interactive 2-D engineering diagram
   Mirrors the biogas plant image:
     [HOPPER] → [BIOREACTOR DRUM] → [CONTROL BOX] → [SCRUBBER] → [GAS CYLINDERS] → [COMPRESSOR]
   Touch / click any highlighted zone to see a live telemetry popup.
───────────────────────────────────────────────────────────────────────────────*/

// Animated gas bubble particles inside the bioreactor
function Bubbles() {
  const bubbles = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    cx: 280 + Math.random() * 160,
    cy: 130 + Math.random() * 60,
    r: 2 + Math.random() * 5,
    dur: 2.5 + Math.random() * 2.5,
    delay: Math.random() * 3,
  }));
  return (
    <>
      {bubbles.map(b => (
        <circle key={b.id} cx={b.cx} cy={b.cy} r={b.r}
          fill="none" stroke="rgba(0,255,157,0.5)" strokeWidth="1">
          <animate attributeName="cy" values={`${b.cy};${b.cy - 55};${b.cy}`}
            dur={`${b.dur}s`} begin={`${b.delay}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.8;0"
            dur={`${b.dur}s`} begin={`${b.delay}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </>
  );
}

// Animated screw rotation lines inside drum
function ScrewConveyor() {
  return (
    <g>
      {/* Shaft */}
      <line x1="230" y1="148" x2="440" y2="148" stroke="#8B6F47" strokeWidth="4" strokeLinecap="round"/>
      {/* Helix blades */}
      {[0,1,2,3,4].map(i => (
        <g key={i}>
          <ellipse cx={258 + i*42} cy={148} rx={6} ry={20}
            fill="rgba(180,120,60,0.5)" stroke="#C8956C" strokeWidth="1.5">
            <animateTransform attributeName="transform" type="rotate"
              values={`0 ${258+i*42} 148;360 ${258+i*42} 148`}
              dur="4s" begin={`${i*0.15}s`} repeatCount="indefinite" />
          </ellipse>
        </g>
      ))}
    </g>
  );
}

// Flow particles along pipes
function PipeFlow({ x1, y1, x2, y2, color = "#00FF9D", count = 8 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    delay: (i / count) * 2,
  }));
  return (
    <>
      {particles.map(p => (
        <circle key={p.id} r="3" fill={color} opacity="0.8">
          <animateMotion dur="2s" begin={`${p.delay}s`} repeatCount="indefinite"
            path={`M${x1},${y1} L${x2},${y2}`} />
          <animate attributeName="opacity" values="0;1;1;0"
            dur="2s" begin={`${p.delay}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </>
  );
}

// Sensor pulse ring
function SensorPulse({ cx, cy, color }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={7} fill={color} opacity={0.9}/>
      <circle cx={cx} cy={cy} r={7} fill="none" stroke={color} strokeWidth="2">
        <animate attributeName="r" values="7;18;7" dur="1.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.9;0;0.9" dur="1.8s" repeatCount="indefinite"/>
      </circle>
    </g>
  );
}

// ── Zone definitions – all clickable hotspot areas ──────────────────────────
function getZones(telemetry) {
  return [
    {
      id: 'hopper',
      label: 'FEEDSTOCK HOPPER',
      hotspot: { x: 70, y: 95, w: 90, h: 110 },
      sensor: { cx: 110, cy: 195, color: '#00E5FF' },
      color: '#00E5FF',
      icon: '🌾',
      status: 'FEEDING ACTIVE',
      metrics: [
        { label: 'Feed Rate', value: '48 kg/hr' },
        { label: 'Moisture', value: '72 %' },
        { label: 'TS Content', value: '28 %' },
        { label: 'VS/TS Ratio', value: '0.84' },
        { label: 'Organic Load', value: '3.4 kg/m³d' },
      ]
    },
    {
      id: 'bioreactor',
      label: 'BIOREACTOR DRUM',
      hotspot: { x: 215, y: 70, w: 240, h: 155 },
      sensor: { cx: 340, cy: 75, color: '#00FF9D' },
      color: '#00FF9D',
      icon: '🦠',
      status: 'MESOPHILIC ACTIVE',
      metrics: [
        { label: 'Core Temp', value: `${telemetry.temperature.toFixed(1)} °C` },
        { label: 'Slurry pH', value: telemetry.ph.toFixed(2) },
        { label: 'P1 Pressure', value: `${telemetry.p1.toFixed(2)} bar` },
        { label: 'Biogas Yield', value: '23.49 m³/day' },
        { label: 'HRT', value: '25 days' },
        { label: 'Volatile Acids', value: '4,150 mg/L' },
      ]
    },
    {
      id: 'control',
      label: 'CONTROL PANEL',
      hotspot: { x: 460, y: 100, w: 80, h: 125 },
      sensor: { cx: 499, cy: 105, color: '#FFC107' },
      color: '#FFC107',
      icon: '🖥',
      status: 'NOMINAL — ALL ONLINE',
      metrics: [
        { label: 'System Status', value: 'ONLINE' },
        { label: 'P1 → P2 Flow', value: `${(telemetry.p1 * 1.8).toFixed(1)} L/min` },
        { label: 'Agitator RPM', value: '22 RPM' },
        { label: 'Power Draw', value: '4.2 kW' },
        { label: 'Uptime', value: '847 hrs' },
      ]
    },
    {
      id: 'scrubber',
      label: 'H₂S SCRUBBER UNIT',
      hotspot: { x: 545, y: 65, w: 85, h: 165 },
      sensor: { cx: 585, cy: 72, color: '#FF4D4D' },
      color: '#FF4D4D',
      icon: '⚗️',
      status: 'EFFICIENT — 92% LIFE',
      metrics: [
        { label: 'H₂S Reduction', value: '99.4 %' },
        { label: 'CH₄ Purity', value: `${telemetry.methane.toFixed(1)} %` },
        { label: 'P2 Pressure', value: `${telemetry.p2.toFixed(2)} bar` },
        { label: 'Water Flow', value: '1.2 L/min' },
        { label: 'Media Sat.', value: '23 %' },
      ]
    },
    {
      id: 'cylinders',
      label: 'GAS STORAGE CYLINDERS',
      hotspot: { x: 638, y: 30, w: 115, h: 170 },
      sensor: { cx: 695, cy: 38, color: '#A78BFA' },
      color: '#A78BFA',
      icon: '🔋',
      status: 'STORAGE 68% FULL',
      metrics: [
        { label: 'Stored Volume', value: '23.49 m³' },
        { label: 'Fill Level', value: `${(telemetry.methane * 0.9).toFixed(0)} %` },
        { label: 'Tank Pressure', value: `${(telemetry.p2 * 1.2).toFixed(2)} bar` },
        { label: 'Cylinders', value: '12 units' },
        { label: 'Export Ready', value: 'YES' },
      ]
    },
    {
      id: 'compressor',
      label: 'COMPRESSOR UNIT',
      hotspot: { x: 638, y: 220, w: 130, h: 75 },
      sensor: { cx: 700, cy: 228, color: '#00E5FF' },
      color: '#00E5FF',
      icon: '⚙️',
      status: 'RUNNING — 1450 RPM',
      metrics: [
        { label: 'Output Pressure', value: `${(telemetry.p1 * 1.5).toFixed(2)} bar` },
        { label: 'Flow Rate', value: '18.4 Nm³/hr' },
        { label: 'Motor Load', value: '76 %' },
        { label: 'Vibration', value: '0.4 mm/s' },
        { label: 'Oil Temp', value: '62 °C' },
      ]
    }
  ];
}

export default function PlantSchematic({ telemetry }) {
  const [activeZone, setActiveZone] = useState(null);
  const [popupPos, setPopupPos] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);
  const zones = getZones(telemetry);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest('.plant-hotspot') && !e.target.closest('.plant-popup')) {
        setActiveZone(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleZoneClick = (zone, e) => {
    e.stopPropagation();
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPopupPos({ x, y });
    setActiveZone(prev => prev?.id === zone.id ? null : zone);
  };

  const activeInfo = activeZone ? zones.find(z => z.id === activeZone.id) : null;

  return (
    <div className="w-full h-full relative select-none bg-gradient-to-b from-slate-950 to-slate-900 rounded-b-lg overflow-hidden"
      style={{ minHeight: 320 }}>
      
      {/* Header strip */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-1.5 bg-slate-950/80 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Activity className="w-3 h-3 text-neon-cyan animate-pulse" />
          <span className="text-[8px] font-mono tracking-widest text-slate-400 uppercase">
            2D INTERACTIVE PLANT SCHEMATIC — TOUCH ANY COMPONENT FOR LIVE DATA
          </span>
        </div>
        <div className="flex gap-3 items-center">
          {zones.map(z => (
            <div key={z.id} className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: z.color }} />
              <span className="text-[7px] font-mono text-slate-500 uppercase">{z.id}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SVG plant diagram */}
      <div className="w-full h-full pt-8 flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox="0 0 800 310"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
          style={{ maxHeight: '100%' }}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a"/>
              <stop offset="100%" stopColor="#1e293b"/>
            </linearGradient>
            <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b"/>
              <stop offset="100%" stopColor="#0f172a"/>
            </linearGradient>
            <linearGradient id="hopperGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a"/>
              <stop offset="100%" stopColor="#14532d"/>
            </linearGradient>
            <linearGradient id="reactorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#166534"/>
              <stop offset="100%" stopColor="#14532d"/>
            </linearGradient>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(0,255,157,0.12)"/>
              <stop offset="100%" stopColor="rgba(0,255,157,0.04)"/>
            </linearGradient>
            <linearGradient id="controlGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6"/>
              <stop offset="100%" stopColor="#1e40af"/>
            </linearGradient>
            <linearGradient id="scrubGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b"/>
              <stop offset="100%" stopColor="#334155"/>
            </linearGradient>
            <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6"/>
              <stop offset="100%" stopColor="#1d4ed8"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="glowSoft">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width="800" height="310" fill="url(#skyGrad)"/>
          {/* Floor */}
          <rect x="0" y="255" width="800" height="55" fill="url(#floorGrad)" rx="0"/>
          {/* Floor grid */}
          {Array.from({length:16},(_,i)=> (
            <line key={i} x1={i*50} y1="255" x2={i*50+25} y2="310"
              stroke="rgba(0,229,255,0.06)" strokeWidth="1"/>
          ))}

          {/* ═══════════════════════════════════════════════
              COMPONENT 1: FEEDSTOCK HOPPER (left green unit)
          ═══════════════════════════════════════════════ */}
          {/* Stand legs */}
          <rect x="82" y="210" width="6" height="45" fill="#15803d"/>
          <rect x="118" y="210" width="6" height="45" fill="#15803d"/>
          {/* Hopper body box */}
          <rect x="72" y="110" width="65" height="100" fill="url(#hopperGrad)" rx="3"/>
          <rect x="72" y="110" width="65" height="100" fill="none" stroke="#22c55e" strokeWidth="1.5" rx="3"/>
          {/* Funnel top */}
          <polygon points="72,110 137,110 125,80 84,80" fill="#16a34a" stroke="#22c55e" strokeWidth="1"/>
          {/* Funnel opening */}
          <rect x="84" y="74" width="41" height="8" fill="#14532d" rx="2"/>
          {/* Control display on hopper */}
          <rect x="80" y="145" width="50" height="30" fill="#0f172a" rx="3" stroke="#22c55e" strokeWidth="1"/>
          <text x="105" y="156" textAnchor="middle" fill="#00FF9D" fontSize="5.5" fontFamily="monospace">88.8</text>
          <text x="105" y="164" textAnchor="middle" fill="#00E5FF" fontSize="5" fontFamily="monospace">FLOW OK</text>
          {/* Green indicator dots */}
          <circle cx="84" cy="188" r="3.5" fill="#00FF9D"><animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite"/></circle>
          <circle cx="92" cy="188" r="3.5" fill="#FF4D4D"/>

          {/* ═══════════════════════════════════════════════
              CONVEYOR PIPE: Hopper → Reactor
          ═══════════════════════════════════════════════ */}
          <rect x="137" y="144" width="80" height="10" fill="#15803d" rx="2"/>
          <rect x="137" y="144" width="80" height="10" fill="none" stroke="#22c55e" strokeWidth="1" rx="2"/>
          {/* Slurry flow */}
          <PipeFlow x1={145} y1={149} x2={217} y2={149} color="#8B6F47" count={6}/>

          {/* ═══════════════════════════════════════════════
              COMPONENT 2: BIOREACTOR DRUM (large green box)
          ═══════════════════════════════════════════════ */}
          {/* Main body */}
          <rect x="217" y="100" width="235" height="110" fill="url(#reactorGrad)" rx="5"/>
          <rect x="217" y="100" width="235" height="110" fill="none" stroke="#22c55e" strokeWidth="2" rx="5"/>
          {/* Dome top half-ellipse */}
          <ellipse cx="334" cy="100" rx="117" ry="32" fill="url(#glassGrad)" stroke="#22c55e" strokeWidth="1.5"/>
          {/* Glass dome highlight */}
          <ellipse cx="325" cy="96" rx="70" ry="14" fill="rgba(255,255,255,0.06)"/>
          {/* Bubbles inside */}
          <clipPath id="reactorClip">
            <rect x="217" y="70" width="235" height="140"/>
          </clipPath>
          <g clipPath="url(#reactorClip)">
            <Bubbles/>
          </g>
          {/* Liquid level indicator */}
          <rect x="220" y="165" width="229" height="42" fill="rgba(139,111,71,0.35)" rx="0 0 4 4"/>
          <line x1="220" y1="165" x2="449" y2="165" stroke="rgba(139,111,71,0.6)" strokeWidth="1" strokeDasharray="4,3"/>
          {/* Screw conveyor */}
          <ScrewConveyor/>
          {/* Support legs */}
          <rect x="240" y="210" width="10" height="45" fill="#15803d"/>
          <rect x="415" y="210" width="10" height="45" fill="#15803d"/>

          {/* ═══════════════════════════════════════════════
              GAS PIPE: Reactor dome top → Scrubber
          ═══════════════════════════════════════════════ */}
          {/* Vertical riser from dome */}
          <line x1="390" y1="78" x2="390" y2="55" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
          {/* Horizontal connector */}
          <line x1="390" y1="55" x2="575" y2="55" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
          {/* Drop into scrubber */}
          <line x1="575" y1="55" x2="575" y2="80" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
          {/* Gas flow particles */}
          <PipeFlow x1={390} y1={65} x2={575} y2={65} color="#00FF9D" count={10}/>

          {/* ═══════════════════════════════════════════════
              COMPONENT 3: CONTROL PANEL BOX
          ═══════════════════════════════════════════════ */}
          <rect x="460" y="108" width="75" height="102" fill="url(#controlGrad)" rx="4"/>
          <rect x="460" y="108" width="75" height="102" fill="none" stroke="#60a5fa" strokeWidth="1.5" rx="4"/>
          {/* Panel display */}
          <rect x="467" y="120" width="60" height="38" fill="#0f172a" rx="3" stroke="#60a5fa" strokeWidth="1"/>
          <text x="497" y="133" textAnchor="middle" fill="#00E5FF" fontSize="6" fontFamily="monospace">SYSTEM CTRL</text>
          <text x="497" y="143" textAnchor="middle" fill="#00FF9D" fontSize="5.5" fontFamily="monospace">{`T:${telemetry.temperature.toFixed(1)}°C`}</text>
          <text x="497" y="152" textAnchor="middle" fill="#FFC107" fontSize="5.5" fontFamily="monospace">{`pH:${telemetry.ph.toFixed(2)}`}</text>
          {/* Door latch */}
          <rect x="487" y="165" width="20" height="32" fill="#1e40af" rx="2" stroke="#3b82f6" strokeWidth="1"/>
          {/* Indicator lights */}
          <circle cx="471" cy="200" r="3" fill="#00FF9D"><animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite"/></circle>
          <circle cx="481" cy="200" r="3" fill="#FFC107"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite"/></circle>
          {/* Support legs */}
          <rect x="475" y="210" width="7" height="45" fill="#1d4ed8"/>
          <rect x="510" y="210" width="7" height="45" fill="#1d4ed8"/>

          {/* ═══════════════════════════════════════════════
              COMPONENT 4: SCRUBBER UNIT (tall cylinders)
          ═══════════════════════════════════════════════ */}
          {/* Main tall cylinder */}
          <rect x="550" y="78" width="50" height="140" fill="url(#scrubGrad)" rx="6"/>
          <rect x="550" y="78" width="50" height="140" fill="none" stroke="#94a3b8" strokeWidth="1.5" rx="6"/>
          {/* Top cap */}
          <ellipse cx="575" cy="78" rx="25" ry="7" fill="#475569" stroke="#94a3b8" strokeWidth="1"/>
          <ellipse cx="575" cy="218" rx="25" ry="7" fill="#475569" stroke="#94a3b8" strokeWidth="1"/>
          {/* Pressure gauge */}
          <circle cx="560" cy="115" r="10" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="560" y1="115" x2={560 + 7*Math.cos((-90 + telemetry.p2*40)*Math.PI/180)} y2={115 + 7*Math.sin((-90 + telemetry.p2*40)*Math.PI/180)} stroke="#00E5FF" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="560" cy="115" r="2" fill="#00E5FF"/>
          {/* Connection pipe to cylinders */}
          <line x1="600" y1="110" x2="638" y2="110" stroke="#64748b" strokeWidth="4" strokeLinecap="round"/>
          <PipeFlow x1={600} y1={110} x2={635} y2={110} color="#A78BFA" count={5}/>
          {/* Small filter cylinder */}
          <rect x="598" y="140" width="25" height="60" fill="#475569" rx="4" stroke="#64748b" strokeWidth="1"/>
          <ellipse cx="610" cy="140" rx="12" ry="4" fill="#64748b"/>
          {/* Pipe to compressor */}
          <line x1="600" y1="175" x2="640" y2="230" stroke="#64748b" strokeWidth="3" strokeLinecap="round"/>

          {/* ═══════════════════════════════════════════════
              COMPONENT 5: GAS STORAGE CYLINDERS (rack)
          ═══════════════════════════════════════════════ */}
          {/* Rack frame */}
          <rect x="638" y="35" width="120" height="165" fill="rgba(30,41,59,0.5)" rx="3" stroke="#475569" strokeWidth="1.5"/>
          {/* Top manifold bar */}
          <rect x="640" y="35" width="116" height="8" fill="#475569" rx="2"/>
          {/* Bottom bar */}
          <rect x="640" y="192" width="116" height="8" fill="#475569" rx="2"/>
          {/* Cylinders - 3 columns, 4 rows */}
          {[0,1,2,3].map(row =>
            [0,1,2].map(col => (
              <g key={`cyl-${row}-${col}`}>
                <rect x={648 + col*36} y={50 + row*35} width={28} height={32}
                  fill="#64748b" rx="14" stroke="#94a3b8" strokeWidth="1"/>
                <ellipse cx={662 + col*36} cy={50 + row*35}
                  rx="14" ry="4" fill="#94a3b8"/>
              </g>
            ))
          )}
          {/* Valve on top left cylinder */}
          <circle cx="662" cy="47" r="4" fill="#475569" stroke="#94a3b8" strokeWidth="1"/>

          {/* ═══════════════════════════════════════════════
              COMPONENT 6: COMPRESSOR (blue box)
          ═══════════════════════════════════════════════ */}
          {/* Body */}
          <rect x="640" y="224" width="115" height="50" fill="url(#compGrad)" rx="8"/>
          <rect x="640" y="224" width="115" height="50" fill="none" stroke="#3b82f6" strokeWidth="2" rx="8"/>
          {/* Exhaust pipe */}
          <line x1="640" y1="250" x2="620" y2="250" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="617" cy="250" r="4" fill="#475569" stroke="#64748b" strokeWidth="1"/>
          {/* Label */}
          <text x="697" y="248" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7" fontFamily="sans-serif" fontStyle="italic">compressor</text>
          {/* Pressure dial */}
          <circle cx="657" cy="244" r="9" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5"/>
          <line x1="657" y1="244" x2={657 + 7*Math.cos((-90 + telemetry.p1*30)*Math.PI/180)} y2={244 + 7*Math.sin((-90 + telemetry.p1*30)*Math.PI/180)} stroke="#FFC107" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="657" cy="244" r="2" fill="#FFC107"/>
          {/* Wheels/feet */}
          <circle cx="655" cy="278" r="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5"/>
          <circle cx="738" cy="278" r="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5"/>
          {/* Compressor spin indicator */}
          <circle cx="720" cy="247" r="12" fill="rgba(0,0,0,0.3)" stroke="#60a5fa" strokeWidth="1"/>
          <line x1="720" y1="247" x2="720" y2="237" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round">
            <animateTransform attributeName="transform" type="rotate"
              values="0 720 247;360 720 247" dur="0.6s" repeatCount="indefinite"/>
          </line>

          {/* ═══════════════════════════════════════════════
              CLICKABLE HOTSPOT OVERLAYS (transparent rects)
          ═══════════════════════════════════════════════ */}
          {zones.map(zone => (
            <g key={zone.id}>
              {/* Hover glow border */}
              <rect
                x={zone.hotspot.x} y={zone.hotspot.y}
                width={zone.hotspot.w} height={zone.hotspot.h}
                fill={activeZone?.id === zone.id ? `${zone.color}22` : 'transparent'}
                stroke={activeZone?.id === zone.id ? zone.color : 'transparent'}
                strokeWidth="2"
                rx="4"
                className="plant-hotspot"
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                onClick={(e) => handleZoneClick(zone, e)}
              >
                {activeZone?.id !== zone.id && (
                  <animate attributeName="stroke" values="transparent;transparent" dur="1s" repeatCount="indefinite"/>
                )}
              </rect>
              {/* Sensor pulse dot */}
              <g onClick={(e) => handleZoneClick(zone, e)} style={{ cursor: 'pointer' }} className="plant-hotspot">
                <SensorPulse cx={zone.sensor.cx} cy={zone.sensor.cy} color={zone.sensor.color}/>
              </g>
            </g>
          ))}

          {/* ═══════════════════════════════════════════════
              LABELS
          ═══════════════════════════════════════════════ */}
          <text x="105" y="270" textAnchor="middle" fill="#22c55e" fontSize="6.5" fontFamily="monospace" opacity="0.8">FEEDER</text>
          <text x="334" y="270" textAnchor="middle" fill="#22c55e" fontSize="6.5" fontFamily="monospace" opacity="0.8">BIOREACTOR</text>
          <text x="497" y="270" textAnchor="middle" fill="#60a5fa" fontSize="6.5" fontFamily="monospace" opacity="0.8">CTRL BOX</text>
          <text x="575" y="270" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace" opacity="0.8">SCRUBBER</text>
          <text x="698" y="270" textAnchor="middle" fill="#a78bfa" fontSize="6.5" fontFamily="monospace" opacity="0.8">STORAGE + COMP.</text>

          {/* Real-time value overlays on plant itself */}
          {/* Temp on reactor */}
          <g filter="url(#glowSoft)">
            <rect x="245" y="108" width="58" height="18" fill="rgba(0,0,0,0.7)" rx="3"/>
            <text x="274" y="120" textAnchor="middle" fill="#00FF9D" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
              {`🌡 ${telemetry.temperature.toFixed(1)}°C`}
            </text>
          </g>
          {/* pH on reactor */}
          <g filter="url(#glowSoft)">
            <rect x="370" y="108" width="50" height="18" fill="rgba(0,0,0,0.7)" rx="3"/>
            <text x="395" y="120" textAnchor="middle" fill="#00E5FF" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
              {`pH ${telemetry.ph.toFixed(2)}`}
            </text>
          </g>
          {/* CH4 on scrubber */}
          <g filter="url(#glowSoft)">
            <rect x="549" y="160" width="52" height="18" fill="rgba(0,0,0,0.7)" rx="3"/>
            <text x="575" y="172" textAnchor="middle" fill="#FF4D4D" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
              {`CH₄ ${telemetry.methane.toFixed(0)}%`}
            </text>
          </g>

        </svg>
      </div>

      {/* ─── FLOATING TELEMETRY POPUP ─── */}
      {activeInfo && (() => {
        // Calculate safe popup position
        const containerEl = svgRef.current?.parentElement?.parentElement;
        const cw = containerEl?.clientWidth || 800;
        const ch = containerEl?.clientHeight || 400;
        const pw = 220, ph = 220;
        let px = popupPos.x + 10;
        let py = popupPos.y + 10;
        if (px + pw > cw) px = popupPos.x - pw - 10;
        if (py + ph > ch - 40) py = popupPos.y - ph - 10;
        if (py < 40) py = 40;

        return (
          <div
            className="plant-popup absolute z-30 pointer-events-auto"
            style={{ left: px, top: py, width: pw }}
          >
            <div className="glass-panel border font-mono shadow-2xl overflow-hidden"
              style={{ borderColor: `${activeInfo.color}60`, background: 'rgba(2,6,23,0.97)' }}>
              
              {/* Popup header */}
              <div className="flex items-center justify-between px-3 py-2 border-b"
                style={{ borderColor: `${activeInfo.color}30`, background: `${activeInfo.color}10` }}>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{activeInfo.icon}</span>
                  <span className="text-[9px] font-bold text-white tracking-wider">{activeInfo.label}</span>
                </div>
                <button onClick={() => setActiveZone(null)}
                  className="text-slate-500 hover:text-white transition-colors ml-2">
                  <X className="w-3 h-3"/>
                </button>
              </div>

              {/* Status badge */}
              <div className="px-3 py-1.5 flex items-center gap-1.5 border-b border-slate-900">
                <Activity className="w-2.5 h-2.5" style={{ color: activeInfo.color }}/>
                <span className="text-[8px] tracking-wider font-semibold" style={{ color: activeInfo.color }}>
                  {activeInfo.status}
                </span>
                <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: activeInfo.color }}/>
              </div>

              {/* Live metrics */}
              <div className="px-3 py-2 space-y-1.5">
                <div className="text-[7px] text-slate-500 tracking-widest uppercase mb-1 flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5 text-neon-cyan"/>
                  LIVE TELEMETRY
                </div>
                {activeInfo.metrics.map((m, i) => (
                  <div key={i} className="flex justify-between items-center text-[9px] border-b border-slate-900/50 pb-1">
                    <span className="text-slate-400">{m.label}</span>
                    <span className="text-white font-bold tabular-nums" style={{ color: i === 0 ? activeInfo.color : undefined }}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-3 py-1.5 bg-slate-950/60 flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-neon-green animate-ping"/>
                <span className="text-[7px] text-slate-600 font-mono tracking-wider">
                  LIVE · UPDATING EVERY 3s
                </span>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
