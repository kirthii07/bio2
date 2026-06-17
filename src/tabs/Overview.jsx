import BiogasPlant2D from '../components/BiogasPlant2D';
import { Activity, Flame, Gauge, Leaf, Radio, ShieldCheck, Thermometer, Wind } from 'lucide-react';

const ACCENT_CYAN = '#00E5FF';
const ACCENT_GREEN = '#00FF9D';

function statusFor(value, warning, critical, inverse = false) {
  if (inverse) {
    if (value < critical) return { label: 'Critical', color: '#FF4D4D' };
    if (value < warning) return { label: 'Watch', color: '#FFC857' };
    return { label: 'Nominal', color: ACCENT_GREEN };
  }

  if (value > critical) return { label: 'Critical', color: '#FF4D4D' };
  if (value > warning) return { label: 'Watch', color: '#FFC857' };
  return { label: 'Nominal', color: ACCENT_GREEN };
}

function SystemCard({ title, value, unit, icon: Icon, color, status }) {
  return (
    <section className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0F172A]/80 px-4 py-3 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">{title}</p>
        <Icon className="h-5 w-5" style={{ color }} />
      </div>
      <div className="mt-2 flex items-end gap-1.5">
        <span className="font-mono text-3xl font-bold leading-none text-white">{value}</span>
        <span className="pb-1 text-sm font-semibold text-slate-400">{unit}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: status.color, boxShadow: `0 0 12px ${status.color}` }} />
        <span className="text-sm font-semibold text-slate-300">{status.label}</span>
      </div>
    </section>
  );
}

function HealthRing({ value }) {
  const pct = Math.min(Math.max(value, 0), 100);
  const radius = 47;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;
  const color = pct > 85 ? ACCENT_GREEN : pct > 70 ? '#FFC857' : '#FF4D4D';

  return (
    <div className="flex h-full items-center justify-center gap-5">
      <svg className="h-32 w-32" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          strokeWidth="10"
          style={{ filter: `drop-shadow(0 0 10px ${color})` }}
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="66" fill="#FFFFFF" fontFamily="Space Mono" fontSize="24" fontWeight="800" textAnchor="middle">
          {pct.toFixed(0)}%
        </text>
      </svg>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">Plant Health</p>
        <p className="mt-1 text-3xl font-bold text-white">Optimal</p>
        <p className="mt-2 text-base font-semibold" style={{ color }}>
          Stable biological conversion
        </p>
      </div>
    </div>
  );
}

function ProgressMetric({ label, value, color }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-wide text-slate-300">{label}</span>
        <span className="font-mono text-xl font-bold text-white">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-white/10 bg-slate-950/80">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}, ${color}99)` }} />
      </div>
    </div>
  );
}

export default function Overview({ telemetry }) {
  const gasStorage = Math.min(Math.max(((telemetry.p2 - 0.8) / 1.2) * 100, 34), 94);
  const plantHealth = Math.min(telemetry.plantHealth, 94);

  const cards = [
    { title: 'Biogas Today', value: '23.5', unit: 'm³', icon: Flame, color: ACCENT_GREEN, status: { label: '+14% Output', color: ACCENT_GREEN } },
    { title: 'Methane Purity', value: telemetry.methane.toFixed(1), unit: '%', icon: Wind, color: ACCENT_CYAN, status: statusFor(telemetry.methane, 60, 55, true) },
    { title: 'Digester Temp', value: telemetry.temperature.toFixed(1), unit: '°C', icon: Thermometer, color: '#FFC857', status: statusFor(telemetry.temperature, 39.5, 41) },
    { title: 'pH Balance', value: telemetry.ph.toFixed(2), unit: 'pH', icon: Leaf, color: ACCENT_GREEN, status: { label: 'Balanced', color: ACCENT_GREEN } },
    { title: 'Gas Storage', value: gasStorage.toFixed(0), unit: '%', icon: Gauge, color: ACCENT_CYAN, status: { label: 'Charging', color: ACCENT_CYAN } },
  ];

  return (
    <main className="relative flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden bg-[#020617] p-3 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(0,229,255,0.13),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(0,255,157,0.10),transparent_28%)]" />

      <section className="relative z-10 grid shrink-0 grid-cols-5 gap-3">
        {cards.map((card) => (
          <SystemCard key={card.title} {...card} />
        ))}
      </section>

      <section className="relative z-10 grid min-h-0 flex-1 grid-cols-12 gap-3">
        <section className="col-span-8 flex min-h-0 flex-col overflow-hidden rounded-lg border border-cyan-300/15 bg-[#0F172A]/70 backdrop-blur-xl">
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <Activity className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-[0.22em]">BIOVOLT Live Plant</span>
              </div>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">Smart Biogas Monitoring System</h1>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-green-300/20 bg-green-300/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#00FF9D] shadow-[0_0_16px_#00FF9D]" />
              <span className="text-base font-bold uppercase tracking-wide text-[#00FF9D]">Operational</span>
            </div>
          </div>
          <div className="relative min-h-0 flex-1">
            <div className="absolute left-5 top-4 z-10 flex gap-3">
              {[
                { label: 'Digester', color: ACCENT_CYAN },
                { label: 'Storage', color: ACCENT_GREEN },
                { label: 'Scrubber', color: '#FFC857' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 rounded border border-white/10 bg-slate-950/70 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                  <span className="text-sm font-semibold text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
            <BiogasPlant2D telemetry={telemetry} />
          </div>
        </section>

        <aside className="col-span-4 grid min-h-0 grid-rows-3 gap-3">
          <section className="rounded-lg border border-white/10 bg-[#0F172A]/75 p-4 backdrop-blur-xl">
            <HealthRing value={plantHealth} />
          </section>

          <section className="rounded-lg border border-white/10 bg-[#0F172A]/75 p-4 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2">
              <Radio className="h-5 w-5 text-[#00E5FF]" />
              <h2 className="text-xl font-bold text-white">Sensor Matrix</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <ProgressMetric label="Pressure P1" value={78} color={ACCENT_CYAN} />
              <ProgressMetric label="Pressure P2" value={58} color={ACCENT_CYAN} />
              <ProgressMetric label="Gas Flow" value={86} color={ACCENT_GREEN} />
              <ProgressMetric label="Cloud Sync" value={99} color={ACCENT_GREEN} />
            </div>
          </section>

          <section className="rounded-lg border border-white/10 bg-[#0F172A]/75 p-4 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#00FF9D]" />
              <h2 className="text-xl font-bold text-white">Mission Status</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Yield', value: '94.6%', color: ACCENT_GREEN },
                { label: 'Latency', value: '14.8ms', color: ACCENT_CYAN },
                { label: 'Sensors', value: '6/6', color: ACCENT_GREEN },
                { label: 'Energy', value: '2.8MWh', color: ACCENT_CYAN },
              ].map((item) => (
                <div key={item.label} className="rounded border border-white/10 bg-slate-950/60 px-3 py-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">{item.label}</p>
                  <p className="mt-1 font-mono text-2xl font-bold" style={{ color: item.color }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}
