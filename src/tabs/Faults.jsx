import { useMemo, useState } from 'react';
import { AlertTriangle, Bell, CheckCircle2, Clock, Search, ShieldAlert } from 'lucide-react';

const FILTERS = ['all', 'critical', 'warning', 'info'];

const severityTheme = {
  critical: {
    label: 'Critical',
    color: '#FF4D4D',
    icon: AlertTriangle,
    glow: 'rgba(255,77,77,0.34)',
    bg: 'rgba(255,77,77,0.10)',
    border: 'rgba(255,77,77,0.36)',
  },
  warning: {
    label: 'Warning',
    color: '#FFC107',
    icon: AlertTriangle,
    glow: 'rgba(255,193,7,0.30)',
    bg: 'rgba(255,193,7,0.10)',
    border: 'rgba(255,193,7,0.34)',
  },
  info: {
    label: 'Info',
    color: '#00E5FF',
    icon: CheckCircle2,
    glow: 'rgba(0,229,255,0.30)',
    bg: 'rgba(0,229,255,0.10)',
    border: 'rgba(0,229,255,0.32)',
  },
};

function StatCard({ label, value, color }) {
  return (
    <section className="rounded-xl border border-white/10 bg-[#0F172A]/80 px-5 py-3 backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 font-mono text-3xl font-bold leading-none" style={{ color }}>
        {value}
      </p>
    </section>
  );
}

function FaultCard({ item, onMarkRead }) {
  const theme = severityTheme[item.severity] ?? severityTheme.info;
  const Icon = theme.icon;

  return (
    <article
      className="relative overflow-hidden rounded-xl border p-5 backdrop-blur-xl transition hover:-translate-y-0.5"
      style={{
        background: `linear-gradient(135deg, rgba(15,23,42,0.92), ${theme.bg})`,
        borderColor: theme.border,
        boxShadow: `0 18px 46px rgba(0,0,0,0.26), 0 0 22px ${theme.glow}`,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)` }} />

      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold uppercase tracking-wide"
            style={{ borderColor: theme.border, backgroundColor: theme.bg, color: theme.color }}
          >
            <Icon className="h-4 w-4" />
            {theme.label}
          </span>
          <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
        </div>
        {!item.read && <span className="h-3 w-3 shrink-0 rounded-full bg-[#00E5FF] shadow-[0_0_14px_#00E5FF]" />}
      </div>

      <p className="text-sm font-semibold leading-relaxed text-slate-300">{item.message}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg border border-white/10 bg-slate-950/55 px-3 py-2">
          <p className="font-semibold uppercase tracking-wide text-slate-500">Category</p>
          <p className="mt-1 font-bold capitalize text-slate-200">{item.category}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-slate-950/55 px-3 py-2">
          <p className="font-semibold uppercase tracking-wide text-slate-500">Time</p>
          <p className="mt-1 flex items-center gap-2 font-mono font-bold text-slate-200">
            <Clock className="h-4 w-4" />
            {item.time}
          </p>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        {item.read ? (
          <span className="flex items-center gap-2 rounded-lg border border-green-300/20 bg-green-300/10 px-4 py-2 text-sm font-bold text-[#00FF9D]">
            <CheckCircle2 className="h-4 w-4" />
            Read
          </span>
        ) : (
          <button
            className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-[#00E5FF] transition hover:bg-cyan-300/20 hover:text-white"
            onClick={() => onMarkRead(item.id)}
            type="button"
          >
            Mark Read
          </button>
        )}
      </div>
    </article>
  );
}

export default function Faults({ notifications = [], onMarkAllRead, onMarkRead }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');

  const criticalCount = notifications.filter((item) => item.severity === 'critical').length;
  const warningCount = notifications.filter((item) => item.severity === 'warning').length;
  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredNotifications = useMemo(() => {
    const query = search.trim().toLowerCase();

    return notifications.filter((item) => {
      const matchesFilter = activeFilter === 'all' || item.severity === activeFilter;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, notifications, search]);

  return (
    <main className="relative flex h-full min-h-0 w-full flex-col gap-4 overflow-hidden bg-[#020617] p-4 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(255,77,77,0.12),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(0,229,255,0.10),transparent_30%)]" />

      <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0F172A]/76 p-4 backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-[#FF4D4D]" />
            <h1 className="text-2xl font-bold text-white">Faults & Notifications</h1>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-400">Real-time monitoring of system alerts and operational status</p>
        </div>

        <div className="flex items-center gap-3">
          <StatCard color="#FF4D4D" label="Critical" value={criticalCount} />
          <StatCard color="#FFC107" label="Warning" value={warningCount} />
          <StatCard color="#00E5FF" label="Unread" value={unreadCount} />
          <button
            className="h-full rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-4 text-sm font-bold text-[#00E5FF] transition hover:bg-cyan-300/20"
            onClick={onMarkAllRead}
            type="button"
          >
            Mark All Read
          </button>
        </div>
      </header>

      <section className="relative z-10 grid min-h-0 flex-1 grid-cols-5 gap-4">
        <aside className="col-span-1 flex min-h-0 flex-col rounded-xl border border-white/10 bg-[#0F172A]/76 p-4 backdrop-blur-xl">
          <div className="relative shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="w-full rounded-lg border border-white/10 bg-slate-950/75 py-3 pl-10 pr-3 text-sm font-semibold text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/50"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search faults..."
              type="text"
              value={search}
            />
          </div>

          <div className="mt-4 grid gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const color = filter === 'critical' ? '#FF4D4D' : filter === 'warning' ? '#FFC107' : filter === 'info' ? '#00E5FF' : '#00FF9D';

              return (
                <button
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-bold uppercase tracking-wide transition ${
                    isActive ? 'bg-white/10 text-white' : 'bg-slate-950/45 text-slate-400 hover:text-white'
                  }`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  style={{ borderColor: isActive ? `${color}88` : 'rgba(255,255,255,0.10)' }}
                  type="button"
                >
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color, boxShadow: isActive ? `0 0 12px ${color}` : 'none' }} />
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-auto rounded-lg border border-white/10 bg-slate-950/45 p-3">
            <div className="flex items-center gap-2 text-[#00E5FF]">
              <Bell className="h-4 w-4" />
              <span className="text-sm font-bold">Shared Alert State</span>
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug text-slate-500">
              Bell drawer and page cards update from the same notification data.
            </p>
          </div>
        </aside>

        <section className="col-span-4 min-h-0 rounded-xl border border-white/10 bg-[#0F172A]/64 p-4 backdrop-blur-xl">
          <div className="grid h-full auto-rows-fr grid-cols-2 gap-4 overflow-hidden">
            {filteredNotifications.map((item) => (
              <FaultCard item={item} key={item.id} onMarkRead={onMarkRead} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
