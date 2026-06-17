import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Flame,
  Gauge,
  Home,
  Leaf,
  Recycle,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const ACCENT_CYAN = '#00E5FF';
const ACCENT_GREEN = '#00FF9D';

const productionData = {
  hourly: [
    { name: '00:00', actual: 0.8, predicted: 0.9 },
    { name: '03:00', actual: 2.9, predicted: 3.0 },
    { name: '06:00', actual: 5.8, predicted: 5.6 },
    { name: '09:00', actual: 9.7, predicted: 9.3 },
    { name: '12:00', actual: 13.9, predicted: 13.4 },
    { name: '15:00', actual: 17.5, predicted: 17.1 },
    { name: '18:00', actual: 20.9, predicted: 20.5 },
    { name: '21:00', actual: 23.5, predicted: 23.0 },
  ],
  daily: [
    { name: 'Mon', actual: 21.4, predicted: 20.8 },
    { name: 'Tue', actual: 22.7, predicted: 22.1 },
    { name: 'Wed', actual: 23.5, predicted: 23.0 },
    { name: 'Thu', actual: 24.1, predicted: 23.7 },
    { name: 'Fri', actual: 23.8, predicted: 24.0 },
    { name: 'Sat', actual: 25.2, predicted: 24.5 },
    { name: 'Sun', actual: 23.5, predicted: 23.1 },
  ],
  weekly: [
    { name: 'W1', actual: 151.8, predicted: 149.6 },
    { name: 'W2', actual: 158.4, predicted: 156.2 },
    { name: 'W3', actual: 162.9, predicted: 160.1 },
    { name: 'W4', actual: 164.5, predicted: 163.2 },
    { name: 'W5', actual: 169.1, predicted: 166.7 },
    { name: 'W6', actual: 172.4, predicted: 170.9 },
  ],
};

const todaysProduction = [
  { name: '06', value: 5.8 },
  { name: '09', value: 9.7 },
  { name: '12', value: 13.9 },
  { name: '15', value: 17.5 },
  { name: '18', value: 20.9 },
  { name: '21', value: 23.5 },
];

const weeklyAverage = [
  { name: 'M', value: 21.4 },
  { name: 'T', value: 22.7 },
  { name: 'W', value: 23.5 },
  { name: 'T', value: 24.1 },
  { name: 'F', value: 23.8 },
  { name: 'S', value: 25.2 },
  { name: 'S', value: 23.5 },
];

const methaneTrend = [
  { name: 'M', value: 60.8 },
  { name: 'T', value: 61.5 },
  { name: 'W', value: 62.1 },
  { name: 'T', value: 61.9 },
  { name: 'F', value: 62.8 },
  { name: 'S', value: 63.2 },
  { name: 'S', value: 62.4 },
];

const temperatureTrend = [
  { name: 'M', value: 36.8 },
  { name: 'T', value: 37.0 },
  { name: 'W', value: 37.2 },
  { name: 'T', value: 37.5 },
  { name: 'F', value: 37.3 },
  { name: 'S', value: 37.6 },
  { name: 'S', value: 37.4 },
];

const topMetrics = [
  { title: 'P1 Pressure', value: '1.82', unit: 'bar', status: 'Stable', icon: Gauge, color: ACCENT_CYAN },
  { title: 'P2 Pressure', value: '0.92', unit: 'bar', status: 'Nominal', icon: Gauge, color: ACCENT_CYAN },
  { title: 'pH', value: '7.15', unit: '', status: 'Balanced', icon: Leaf, color: ACCENT_GREEN },
  { title: 'Temperature', value: '37.4', unit: '°C', status: 'Mesophilic', icon: Thermometer, color: '#FFC857' },
  { title: 'Methane Purity', value: '62.4', unit: '%', status: 'High Yield', icon: Wind, color: ACCENT_CYAN },
  { title: 'Plant Health', value: '94', unit: '%', status: 'Optimal', icon: Activity, color: ACCENT_GREEN },
];

const insightCards = [
  { title: "Today's Production", value: '23.5', unit: 'm³', delta: '+14%', data: todaysProduction, color: ACCENT_GREEN },
  { title: 'Weekly Average', value: '23.4', unit: 'm³/day', delta: '+6%', data: weeklyAverage, color: ACCENT_CYAN },
  { title: 'Methane Trend', value: '62.4', unit: '%', delta: '+1.6%', data: methaneTrend, color: ACCENT_GREEN },
  { title: 'Temperature Trend', value: '37.4', unit: '°C', delta: '±0.4°', data: temperatureTrend, color: '#FFC857' },
];

const sustainability = [
  { label: 'CO₂ Saved', value: '1,421', unit: 'kg', icon: Leaf, color: ACCENT_GREEN },
  { label: 'Waste Recycled', value: '3,255', unit: 'kg', icon: Recycle, color: ACCENT_CYAN },
  { label: 'LPG Replaced', value: '98.4', unit: 'cyl', icon: Flame, color: '#FFC857' },
  { label: 'Households Powered', value: '45', unit: 'homes', icon: Home, color: ACCENT_GREEN },
  { label: 'Energy Generated', value: '2,843', unit: 'kWh', icon: Zap, color: ACCENT_CYAN },
];

function getUnitColor(unit) {
  if (unit === 'bar' || unit === '%' || unit === 'm³' || unit === 'm³/day') return 'text-cyan-100/70';
  return 'text-slate-300/70';
}

function MetricCard({ metric }) {
  const Icon = metric.icon;

  return (
    <section className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0F172A]/80 px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${metric.color}, transparent)` }} />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">{metric.title}</p>
        <Icon className="h-5 w-5" style={{ color: metric.color }} />
      </div>
      <div className="mt-2 flex items-end gap-1.5">
        <span className="font-mono text-3xl font-bold leading-none text-white">{metric.value}</span>
        {metric.unit && <span className={`pb-1 text-base font-semibold ${getUnitColor(metric.unit)}`}>{metric.unit}</span>}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: metric.color, boxShadow: `0 0 12px ${metric.color}` }} />
        <span className="text-sm font-semibold text-slate-300">{metric.status}</span>
      </div>
    </section>
  );
}

function MiniGraph({ data, color }) {
  const gradientId = `mini-${color.replace('#', '')}`;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 6, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.32} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.2} fill={`url(#${gradientId})`} dot={false} />
        <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function InsightCard({ item }) {
  return (
    <section className="min-h-0 rounded-lg border border-white/10 bg-[#0F172A]/75 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">{item.title}</p>
          <div className="mt-1 flex items-end gap-1.5">
            <span className="font-mono text-3xl font-bold leading-none text-white">{item.value}</span>
            <span className="pb-1 text-sm font-semibold text-slate-400">{item.unit}</span>
          </div>
        </div>
        <span className="rounded border px-2 py-1 text-sm font-bold" style={{ borderColor: `${item.color}55`, color: item.color, backgroundColor: `${item.color}12` }}>
          {item.delta}
        </span>
      </div>
      <div className="mt-2 h-[54px]">
        <MiniGraph data={item.data} color={item.color} />
      </div>
    </section>
  );
}

function SustainabilityCard({ item }) {
  const Icon = item.icon;

  return (
    <section className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0F172A]/75 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">{item.label}</p>
        <Icon className="h-5 w-5" style={{ color: item.color }} />
      </div>
      <div className="mt-2 flex items-end gap-1.5">
        <span className="font-mono text-3xl font-bold leading-none text-white">{item.value}</span>
        <span className="pb-1 text-sm font-semibold text-slate-400">{item.unit}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
    </section>
  );
}

export default function Monitoring() {
  const [activeRange, setActiveRange] = useState('daily');
  const chartData = productionData[activeRange];

  return (
    <main className="relative flex h-full max-h-screen min-h-0 w-full select-none flex-col gap-3 overflow-hidden bg-[#020617] p-3 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_5%,rgba(0,229,255,0.12),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(0,255,157,0.10),transparent_30%)]" />

      <section className="relative z-10 grid shrink-0 grid-cols-6 gap-3">
        {topMetrics.map((metric) => (
          <MetricCard key={metric.title} metric={metric} />
        ))}
      </section>

      <section className="relative z-10 grid min-h-0 flex-1 grid-cols-10 gap-3">
        <section className="col-span-7 flex min-h-0 flex-col rounded-lg border border-cyan-300/15 bg-[#0F172A]/70 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="mb-3 flex shrink-0 items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <BarChart3 className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-[0.22em]">Production Trend</span>
              </div>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">Actual vs Predicted Production</h2>
            </div>
            <div className="flex rounded-lg border border-white/10 bg-slate-950/70 p-1">
              {['hourly', 'daily', 'weekly'].map((range) => (
                <button
                  className={`rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide transition ${
                    activeRange === range
                      ? 'bg-cyan-300/15 text-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.22)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  key={range}
                  onClick={() => setActiveRange(range)}
                  type="button"
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-2 flex shrink-0 items-center gap-5 text-sm font-semibold">
            <span className="flex items-center gap-2 text-cyan-200">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
              Actual Production
            </span>
            <span className="flex items-center gap-2 text-green-200">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00FF9D] shadow-[0_0_12px_#00FF9D]" />
              Predicted Production
            </span>
          </div>

          <div className="min-h-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 14, right: 18, left: 2, bottom: 4 }}>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="4 8" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#64748B"
                  tick={{ fill: '#CBD5E1', fontSize: 13, fontWeight: 700 }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(148, 163, 184, 0.24)' }}
                />
                <YAxis
                  stroke="#64748B"
                  tick={{ fill: '#CBD5E1', fontSize: 13, fontWeight: 700 }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(148, 163, 184, 0.24)' }}
                  width={42}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(2, 6, 23, 0.94)',
                    border: '1px solid rgba(0, 229, 255, 0.35)',
                    borderRadius: 8,
                    color: '#F8FAFC',
                    fontSize: 13,
                  }}
                  cursor={{ stroke: 'rgba(0, 229, 255, 0.28)', strokeWidth: 1 }}
                />
                <Line type="monotone" dataKey="actual" name="Actual Production" stroke={ACCENT_CYAN} strokeWidth={3} dot={false} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="predicted" name="Predicted Production" stroke={ACCENT_GREEN} strokeDasharray="7 7" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <aside className="col-span-3 grid min-h-0 grid-rows-4 gap-3">
          {insightCards.map((item) => (
            <InsightCard key={item.title} item={item} />
          ))}
        </aside>
      </section>

      <section className="relative z-10 grid shrink-0 grid-cols-5 gap-3">
        {sustainability.map((item) => (
          <SustainabilityCard key={item.label} item={item} />
        ))}
      </section>
    </main>
  );
}
