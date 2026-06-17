import React, { useState } from 'react';
import { X, Activity } from 'lucide-react';

// ── Animated flowing dash along a path ──
function FlowingPipe({ d, color = '#00E5FF', speed = 8 }) {
  return (
    <>
      <path d={d} stroke="rgba(0,229,255,0.15)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d={d} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"
        strokeDasharray="12 20" opacity="0.9">
        <animate attributeName="stroke-dashoffset" from="32" to="0" dur={`${speed}s`} repeatCount="indefinite" />
      </path>
    </>
  );
}

// ── Sensor node badge (in SVG) ──
function SensorBadge({ x, y, label, value, color = '#00E5FF' }) {
  return (
    <g>
      <circle cx={x} cy={y} r="6" fill={color} opacity="0.2">
        <animate attributeName="r" values="5;9;5" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx={x} cy={y} r="4" fill={color} />
      <rect x={x + 10} y={y - 12} width="62" height="22" rx="3"
        fill="rgba(2,6,23,0.88)" stroke={color} strokeWidth="0.8" opacity="0.95" />
      <text x={x + 41} y={y - 3} textAnchor="middle"
        fontSize="7" fontFamily="Space Mono" fill={color} fontWeight="700">
        {label}
      </text>
      <text x={x + 41} y={y + 6} textAnchor="middle"
        fontSize="6.5" fontFamily="Space Mono" fill="rgba(255,255,255,0.75)">
        {value}
      </text>
    </g>
  );
}

// ── Floating Info Card (HTML overlay) ──
function InfoCard({ data, position, onClose }) {
  if (!data) return null;

  const statusColor = {
    'Operational': '#00FF9D',
    'Good': '#00FF9D',
    'Stable': '#00FF9D',
    'Active': '#00E5FF',
    'Warning': '#FFC107',
  };

  return (
    <div
      className="absolute z-30 glass-panel border border-slate-700 p-4 shadow-glow-cyan bg-slate-950/95 backdrop-blur-xl font-mono max-w-[240px] animate-[slide-down_0.2s_ease-out]"
      style={{ left: position.x, top: position.y, borderColor: `${data.accent}50` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2.5">
        <span className="text-[10px] font-bold text-white tracking-widest uppercase">{data.title}</span>
        <button
          onClick={onClose}
          className="p-0.5 hover:bg-slate-800 rounded transition-colors"
        >
          <X className="w-3 h-3 text-slate-500 hover:text-neon-red" />
        </button>
      </div>

      {/* Data rows */}
      <div className="space-y-1.5">
        {data.rows.map((row, idx) => (
          <div key={idx} className="flex items-center justify-between text-[9px]">
            <span className="text-slate-400">{row.label}</span>
            <span className="text-white font-semibold" style={{ color: row.highlight ? data.accent : undefined }}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Status footer */}
      {data.status && (
        <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor[data.status] || '#00FF9D', boxShadow: `0 0 4px ${statusColor[data.status] || '#00FF9D'}` }} />
          <span className="text-[8.5px] tracking-widest uppercase" style={{ color: statusColor[data.status] || '#00FF9D' }}>
            {data.status}
          </span>
        </div>
      )}
    </div>
  );
}

export default function BiogasPlant2D({ telemetry, onComponentClick }) {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const gasLevel = Math.min(Math.max(((telemetry.p2 - 1.0) / 3.6) * 100, 20), 95);
  const digesterTemp = telemetry.temperature.toFixed(1);
  const methane = telemetry.methane.toFixed(1);
  const ph = telemetry.ph.toFixed(2);
  const p1 = telemetry.p1.toFixed(2);
  const p2 = telemetry.p2.toFixed(2);

  const tankTotalH = 130;
  const tankY = 80;
  const tankH = tankTotalH;
  const tankX = 390;
  const tankW = 60;
  const fillH = (gasLevel / 100) * tankH;
  const fillY = tankY + tankH - fillH;

  // Component data definitions — NO repeated data between components
  const componentData = {
    digester: {
      title: 'DIGESTER TANK',
      accent: '#00E5FF',
      status: 'Operational',
      rows: [
        { label: 'Temperature', value: `${digesterTemp}°C` },
        { label: 'pH Level', value: ph },
        { label: 'P1 Pressure', value: `${p1} bar` },
        { label: 'Health', value: 'Good', highlight: true },
        { label: 'Organic Load Rate', value: '3.4 kg/m³d' },
      ]
    },
    gasHolder: {
      title: 'GAS HOLDER',
      accent: '#00FF9D',
      status: 'Stable',
      rows: [
        { label: 'Storage Level', value: `${gasLevel.toFixed(0)}%`, highlight: true },
        { label: 'Methane Purity', value: `${methane}%` },
        { label: 'P2 Pressure', value: `${p2} bar` },
        { label: 'H₂S Content', value: '185 ppm' },
      ]
    },
    scrubber: {
      title: 'SCRUBBER UNIT',
      accent: '#FFC107',
      status: 'Active',
      rows: [
        { label: 'H₂S Removal', value: '99.4%', highlight: true },
        { label: 'Media Saturation', value: '23%' },
        { label: 'Water Flow', value: '1.2 L/min' },
        { label: 'Pressure Drop', value: '0.12 bar' },
      ]
    },
    feedInlet: {
      title: 'FEED INLET',
      accent: '#00E5FF',
      status: 'Operational',
      rows: [
        { label: 'Feed Rate', value: '12.5 kg/hr', highlight: true },
        { label: 'Moisture', value: '82%' },
        { label: 'Feedstock Type', value: 'Mixed Organic' },
      ]
    },
    gasOutlet: {
      title: 'GAS OUTLET',
      accent: '#FFC107',
      status: 'Active',
      rows: [
        { label: 'Output Flow', value: '2.4 m³/hr', highlight: true },
        { label: 'CH₄ Purity', value: `${methane}%` },
        { label: 'Temperature', value: '28.3°C' },
        { label: 'Calorific Value', value: '21.4 MJ/m³' },
      ]
    },
  };

  // Position map for info card
  const positionMap = {
    digester: { x: '22%', top: '8%' },
    gasHolder: { x: '52%', top: '8%' },
    scrubber: { x: '68%', top: '8%' },
    feedInlet: { x: '2%', top: '30%' },
    gasOutlet: { x: '75%', top: '30%' },
  };

  const handleClick = (id) => {
    setSelectedComponent(prev => prev === id ? null : id);
  };

  const cardPos = selectedComponent ? positionMap[selectedComponent] : null;

  return (
    <div className="w-full h-full relative">
      {/* Floating info card */}
      {selectedComponent && componentData[selectedComponent] && (
        <InfoCard
          data={componentData[selectedComponent]}
          position={{ x: cardPos.x, y: cardPos.top }}
          onClose={() => setSelectedComponent(null)}
        />
      )}

      <svg
        viewBox="0 0 700 320"
        className="w-full h-full"
        style={{ fontFamily: "'Space Mono', monospace", cursor: 'pointer' }}
      >
        {/* ── Defs ── */}
        <defs>
          <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,229,255,0.06)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="gasFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00FF9D" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.4" />
          </linearGradient>
          <radialGradient id="digesterGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#0F2040" stopOpacity="1" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="scrubberGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1a0a00" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="cylinderGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,229,255,0.15)" />
            <stop offset="40%" stopColor="rgba(0,229,255,0.05)" />
            <stop offset="80%" stopColor="rgba(0,229,255,0.02)" />
            <stop offset="100%" stopColor="rgba(0,229,255,0.12)" />
          </linearGradient>
          <clipPath id="tankClip">
            <rect x={tankX} y={tankY} width={tankW} height={tankH} rx="4" />
          </clipPath>
          <filter id="hoverGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width="700" height="320" fill="url(#bpGrid)" />

        {/* ── Section Labels ── */}
        <text x="148" y="22" textAnchor="middle" fontSize="7" fill="rgba(0,229,255,0.5)" fontWeight="700" letterSpacing="2">ANAEROBIC DIGESTER</text>
        <text x="420" y="22" textAnchor="middle" fontSize="7" fill="rgba(0,255,157,0.5)" fontWeight="700" letterSpacing="2">GAS STORAGE</text>
        <text x="590" y="22" textAnchor="middle" fontSize="7" fill="rgba(255,193,7,0.5)" fontWeight="700" letterSpacing="2">SCRUBBER UNIT</text>

        {/* ═══ FEED INLET ═══ */}
        <g onClick={() => handleClick('feedInlet')} style={{ cursor: 'pointer' }} className="svg-clickable">
          <rect x="28" y="140" width="45" height="24" fill="#0f172a" stroke="#00E5FF" strokeWidth="1.2" rx="3"
            opacity={selectedComponent === 'feedInlet' ? 1 : 0.8} />
          <text x="50" y="133" textAnchor="middle" fontSize="6" fill="rgba(0,229,255,0.7)">FEED INLET</text>
          <rect x="28" y="149" width="45" height="6" fill="rgba(0,229,255,0.3)" rx="1">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
          </rect>
          {selectedComponent === 'feedInlet' && (
            <rect x="26" y="138" width="49" height="28" fill="none" stroke="#00E5FF" strokeWidth="2" rx="4" filter="url(#hoverGlow)" />
          )}
        </g>

        {/* Inlet pipe to digester */}
        <rect x="73" y="148" width="0" height="8" fill="#0f172a" />
        <line x1="73" y1="152" x2="73" y2="152" stroke="#00E5FF" strokeWidth="1" />

        {/* ═══ [01] DIGESTER TANK ═══ */}
        <g onClick={() => handleClick('digester')} style={{ cursor: 'pointer' }}>
          <ellipse cx="148" cy="68" rx="75" ry="18" fill="url(#digesterGrad)" stroke="#00E5FF" strokeWidth="1.5" />
          <path d="M 80 68 Q 148 42 216 68" fill="none" stroke="rgba(0,229,255,0.5)" strokeWidth="1" />
          <rect x="73" y="68" width="150" height="160" fill="url(#digesterGrad)" stroke="#00E5FF" strokeWidth="1.5" rx="2" />
          <rect x="73" y="68" width="12" height="160" fill="rgba(0,229,255,0.08)" rx="2" />
          <line x1="73" y1="140" x2="223" y2="140" stroke="rgba(0,229,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="73" y1="170" x2="223" y2="170" stroke="rgba(0,229,255,0.08)" strokeWidth="1" strokeDasharray="4 4" />
          <ellipse cx="148" cy="228" rx="75" ry="12" fill="#020617" stroke="#00E5FF" strokeWidth="1.5" />

          {/* Agitator */}
          <line x1="148" y1="68" x2="148" y2="228" stroke="rgba(0,229,255,0.2)" strokeWidth="2" strokeDasharray="6 4" />
          <ellipse cx="148" cy="150" rx="30" ry="5" fill="none" stroke="rgba(0,229,255,0.3)" strokeWidth="1">
            <animateTransform attributeName="transform" type="rotate" from="0 148 150" to="360 148 150" dur="8s" repeatCount="indefinite" />
          </ellipse>

          {/* Label */}
          <rect x="100" y="90" width="96" height="36" rx="4" fill="rgba(2,6,23,0.85)" stroke="rgba(0,229,255,0.4)" strokeWidth="0.8" />
          <text x="148" y="104" textAnchor="middle" fontSize="7.5" fill="#00E5FF" fontWeight="700">[01] DIGESTER</text>
          <text x="148" y="116" textAnchor="middle" fontSize="6.5" fill="rgba(255,255,255,0.6)">{digesterTemp}°C · pH {ph}</text>

          {/* Click indicator */}
          {selectedComponent === 'digester' && (
            <rect x="71" y="48" width="154" height="194" fill="none" stroke="#00E5FF" strokeWidth="2.5" rx="6" strokeDasharray="6 3" opacity="0.7">
              <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.5s" repeatCount="indefinite" />
            </rect>
          )}
        </g>

        {/* ═══ PIPELINE: DIGESTER → GAS STORAGE ═══ */}
        <line x1="148" y1="50" x2="148" y2="35" stroke="rgba(0,255,157,0.3)" strokeWidth="4" />
        <line x1="148" y1="35" x2="390" y2="35" stroke="rgba(0,255,157,0.3)" strokeWidth="4" />
        <line x1="390" y1="35" x2="390" y2="80" stroke="rgba(0,255,157,0.3)" strokeWidth="4" />
        <FlowingPipe d="M 148 50 L 148 35 L 390 35 L 390 80" color="#00FF9D" speed="6" />
        <rect x="230" y="26" width="76" height="14" rx="3" fill="rgba(2,6,23,0.8)" stroke="rgba(0,255,157,0.3)" strokeWidth="0.8" />
        <text x="268" y="36" textAnchor="middle" fontSize="6" fill="#00FF9D" fontWeight="700">BIOGAS FLOW →</text>

        {/* ═══ [02] VERTICAL CYLINDRICAL GAS TANK ═══ */}
        <g onClick={() => handleClick('gasHolder')} style={{ cursor: 'pointer' }}>
          <ellipse cx={tankX + tankW / 2} cy={tankY} rx={tankW / 2} ry="8" fill="#0a1628" stroke="#00FF9D" strokeWidth="1.8" />
          <ellipse cx={tankX + tankW / 2} cy={tankY} rx={tankW / 2 - 4} ry="5" fill="none" stroke="rgba(0,255,157,0.3)" strokeWidth="0.8" />
          <rect x={tankX} y={tankY} width={tankW} height={tankH} rx="4" fill="#060f1e" stroke="#00FF9D" strokeWidth="1.8" />

          <g clipPath="url(#tankClip)">
            <rect x={tankX} y={fillY} width={tankW} height={fillH} fill="url(#gasFillGrad)" opacity="0.85">
              <animate attributeName="height" values={`${fillH};${fillH + 3};${fillH}`} dur="3s" repeatCount="indefinite" />
              <animate attributeName="y" values={`${fillY};${fillY - 3};${fillY}`} dur="3s" repeatCount="indefinite" />
            </rect>
            <ellipse cx={tankX + tankW / 2} cy={fillY} rx={tankW / 2} ry="4" fill="rgba(0,255,157,0.3)">
              <animate attributeName="cy" values={`${fillY};${fillY - 3};${fillY}`} dur="3s" repeatCount="indefinite" />
            </ellipse>
          </g>

          <rect x={tankX} y={tankY} width={tankW} height={tankH} rx="4" fill="url(#cylinderGlass)" />
          <ellipse cx={tankX + tankW / 2} cy={tankY + tankH} rx={tankW / 2} ry="8" fill="#0a1628" stroke="#00FF9D" strokeWidth="1.8" />

          {/* Level indicator */}
          <line x1={tankX - 8} y1={fillY} x2={tankX} y2={fillY} stroke="#00FF9D" strokeWidth="1.5" />
          <line x1={tankX - 8} y1={tankY + tankH} x2={tankX - 8} y2={tankY} stroke="rgba(0,255,157,0.25)" strokeWidth="1" />
          <line x1={tankX - 8} y1={tankY} x2={tankX - 4} y2={tankY} stroke="rgba(0,255,157,0.4)" strokeWidth="1" />
          <line x1={tankX - 8} y1={tankY + tankH} x2={tankX - 4} y2={tankY + tankH} stroke="rgba(0,255,157,0.4)" strokeWidth="1" />

          {/* % badge */}
          <rect x={tankX + tankW + 4} y={fillY - 10} width="52" height="20" rx="3" fill="rgba(2,6,23,0.92)" stroke="#00FF9D" strokeWidth="1" />
          <text x={tankX + tankW + 30} y={fillY - 1} textAnchor="middle" fontSize="8" fill="#00FF9D" fontWeight="700">{gasLevel.toFixed(0)}%</text>
          <text x={tankX + tankW + 30} y={fillY + 7} textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.5)">GAS LEVEL</text>

          <text x={tankX + tankW / 2} y={tankY + tankH + 22} textAnchor="middle" fontSize="7" fill="#00FF9D" fontWeight="700">[02] GAS STORAGE</text>
          <text x={tankX + tankW / 2} y={tankY + tankH + 32} textAnchor="middle" fontSize="6" fill="rgba(255,255,255,0.45)">CH₄ {methane}%</text>

          {selectedComponent === 'gasHolder' && (
            <rect x={tankX - 4} y={tankY - 12} width={tankW + 8} height={tankH + 24} fill="none" stroke="#00FF9D" strokeWidth="2.5" rx="6" strokeDasharray="6 3" opacity="0.7">
              <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.5s" repeatCount="indefinite" />
            </rect>
          )}
        </g>

        {/* ═══ PIPELINE: GAS TANK → SCRUBBER ═══ */}
        <line x1={tankX + tankW} y1="145" x2="455" y2="145" stroke="rgba(255,193,7,0.2)" strokeWidth="4" />
        <FlowingPipe d="M 450 145 L 540 145" color="#FFC107" speed="5" />

        {/* ═══ [03] SCRUBBER UNIT ═══ */}
        <g onClick={() => handleClick('scrubber')} style={{ cursor: 'pointer' }}>
          <rect x="540" y="65" width="54" height="165" rx="6" fill="url(#scrubberGrad)" stroke="#FFC107" strokeWidth="1.5" />
          <ellipse cx="567" cy="65" rx="27" ry="8" fill="#1a0a00" stroke="#FFC107" strokeWidth="1.5" />
          <ellipse cx="567" cy="230" rx="27" ry="8" fill="#1a0a00" stroke="#FFC107" strokeWidth="1.5" />

          {[85, 100, 115, 130, 145, 160, 175, 190, 205].map((yy, i) => (
            <line key={i} x1="544" y1={yy} x2="590" y2={yy} stroke="rgba(255,193,7,0.12)" strokeWidth="1.5" strokeDasharray="3 2" />
          ))}
          <rect x="540" y="65" width="8" height="165" fill="rgba(255,193,7,0.06)" rx="6" />

          <rect x="530" y="88" width="74" height="30" rx="4" fill="rgba(2,6,23,0.85)" stroke="rgba(255,193,7,0.4)" strokeWidth="0.8" />
          <text x="567" y="101" textAnchor="middle" fontSize="7" fill="#FFC107" fontWeight="700">[03] SCRUBBER</text>
          <text x="567" y="112" textAnchor="middle" fontSize="6" fill="rgba(255,255,255,0.5)">H₂S REMOVAL</text>

          {selectedComponent === 'scrubber' && (
            <rect x="536" y="55" width="62" height="185" fill="none" stroke="#FFC107" strokeWidth="2.5" rx="8" strokeDasharray="6 3" opacity="0.7">
              <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.5s" repeatCount="indefinite" />
            </rect>
          )}
        </g>

        {/* ═══ GAS OUTLET ═══ */}
        <g onClick={() => handleClick('gasOutlet')} style={{ cursor: 'pointer' }}>
          <rect x="594" y="130" width="42" height="10" rx="2" fill="#1a0a00" stroke="#FFC107" strokeWidth="1" />
          <text x="616" y="120" textAnchor="middle" fontSize="6" fill="rgba(255,193,7,0.7)">GAS OUT</text>
          <text x="646" y="142" textAnchor="middle" fontSize="16" fill="#FFC107" opacity="0.8">🔥</text>
          {selectedComponent === 'gasOutlet' && (
            <rect x="592" y="118" width="60" height="30" fill="none" stroke="#FFC107" strokeWidth="2" rx="4" filter="url(#hoverGlow)" />
          )}
        </g>

        {/* Waste drain */}
        <line x1="567" y1="238" x2="567" y2="258" stroke="rgba(255,193,7,0.3)" strokeWidth="3" />
        <line x1="547" y1="258" x2="587" y2="258" stroke="rgba(255,193,7,0.3)" strokeWidth="2" />
        <text x="567" y="272" textAnchor="middle" fontSize="5.5" fill="rgba(255,193,7,0.4)">EFFLUENT</text>

        {/* ═══ SENSOR BADGES ═══ */}
        <SensorBadge x={150} y={188} label="SEN-P1" value={`${p1} bar`} color="#00E5FF" />
        <SensorBadge x={tankX + 22} y={tankY + 28} label="SEN-P2" value={`${p2} bar`} color="#FF4D4D" />
        <SensorBadge x={544} y={175} label="SEN-SCR" value="99.4% eff" color="#FFC107" />
        <SensorBadge x={75} y={210} label="SEN-pH" value={`pH ${ph}`} color="#00FF9D" />
        <SensorBadge x={216} y={168} label="SEN-T" value={`${digesterTemp}°C`} color="#00E5FF" />

        {/* ═══ BOTTOM STATUS BAR ═══ */}
        <rect x="8" y="285" width="680" height="28" rx="4" fill="rgba(2,6,23,0.7)" stroke="rgba(0,229,255,0.15)" strokeWidth="0.8" />
        <circle cx="28" cy="299" r="3" fill="#00FF9D">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <text x="36" y="303" fontSize="6.5" fill="rgba(255,255,255,0.6)" fontFamily="Space Mono">SYSTEM ONLINE</text>
        <text x="160" y="303" fontSize="6" fill="rgba(0,229,255,0.5)" fontFamily="Space Mono">│</text>
        <text x="170" y="303" fontSize="6.5" fill="rgba(255,255,255,0.5)" fontFamily="Space Mono">MESOPHILIC MODE · 37°C</text>
        <text x="340" y="303" fontSize="6" fill="rgba(0,229,255,0.5)" fontFamily="Space Mono">│</text>
        <text x="350" y="303" fontSize="6.5" fill="rgba(255,255,255,0.5)" fontFamily="Space Mono">CLICK ANY COMPONENT FOR DETAILS</text>
        <text x="570" y="303" fontSize="6" fill="rgba(0,229,255,0.5)" fontFamily="Space Mono">│</text>
        <circle cx="582" cy="299" r="3" fill="#FFC107">
          <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <text x="590" y="303" fontSize="6.5" fill="rgba(255,193,7,0.7)" fontFamily="Space Mono">5 SENSORS</text>

        {/* Corner brackets */}
        <path d="M 2 10 L 2 2 L 10 2" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="1.5" />
        <path d="M 690 10 L 690 2 L 682 2" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="1.5" />
        <path d="M 2 310 L 2 318 L 10 318" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="1.5" />
        <path d="M 690 310 L 690 318 L 682 318" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
