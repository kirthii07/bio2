import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Bell, CheckCircle2, LogOut, Radio, User as UserIcon, X } from 'lucide-react';

const severityStyle = {
  critical: { icon: AlertTriangle, color: '#FF4D4D', label: 'Critical' },
  warning: { icon: AlertTriangle, color: '#FFC107', label: 'Warning' },
  info: { icon: CheckCircle2, color: '#00E5FF', label: 'Info' },
};

function DrawerItem({ item, onMarkRead }) {
  const config = severityStyle[item.severity] ?? severityStyle.info;
  const Icon = item.read ? CheckCircle2 : config.icon;

  return (
    <button
      className="w-full rounded-lg border border-white/10 bg-[#0F172A]/85 p-3 text-left transition hover:border-cyan-300/40 hover:bg-slate-900/90"
      onClick={() => onMarkRead(item.id)}
      type="button"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950/70" style={{ color: item.read ? '#00FF9D' : config.color }}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-bold text-white">{item.title}</p>
            {!item.read && <span className="h-2 w-2 shrink-0 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />}
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-slate-500">{item.time}</p>
        </div>
      </div>
    </button>
  );
}

export default function Header({ user, onLogout, notifications = [], onMarkAllRead, onMarkRead }) {
  const [time, setTime] = useState(new Date());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const unreadCount = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: '2-digit' });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <>
      <header className="relative z-40 flex h-14 w-full shrink-0 select-none items-center justify-between border-b border-slate-800 bg-biovolt-card px-5 shadow-md">
        <div className="flex w-1/4 items-center gap-3">
          <img
            alt="BioVolt Logo"
            className="h-9 w-9 rounded-lg border border-slate-700/50"
            src="/logo.svg"
            style={{ filter: 'drop-shadow(0 0 6px rgba(0,229,255,0.3))' }}
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-[0.15em] text-white">
                BIO<span className="text-neon-green">VOLT</span>
              </span>
              <span className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-widest text-neon-cyan">
                v2.0 AI-IOT
              </span>
            </div>
            <p className="font-mono text-[7px] uppercase tracking-wider text-slate-500">SPARK INVOTECH</p>
          </div>
        </div>

        <div className="flex-1 text-center">
          <div className="flex items-center justify-center gap-2">
            <Radio className="h-3 w-3 animate-pulse text-neon-cyan" />
            <h2 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-100">Smart Biogas Monitoring System</h2>
          </div>
          <p className="mt-0.5 font-mono text-[8px] uppercase tracking-widest text-neon-green/70 glow-text-green">
            Anaerobic Methanogenesis Telemetry Matrix
          </p>
        </div>

        <div className="flex w-1/4 items-center justify-end gap-4">
          <div className="hidden border-r border-slate-800 pr-4 text-right font-mono md:block">
            <div className="text-[9px] tracking-wider text-slate-400">{formatDate(time)}</div>
            <div className="text-[10px] font-bold tracking-widest text-neon-cyan">{formatTime(time)}</div>
          </div>

          <button
            aria-label="Open notifications"
            className="relative rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition hover:border-cyan-300/50 hover:text-[#00E5FF]"
            onClick={() => setDrawerOpen(true)}
            type="button"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border border-red-300/60 bg-[#FF4D4D] px-1 text-[10px] font-bold text-white shadow-[0_0_14px_rgba(255,77,77,0.65)]">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="hidden text-right lg:block">
              <div className="text-[10px] font-bold tracking-wide text-white">{user.name}</div>
              <div className="font-mono text-[7px] uppercase tracking-widest text-neon-cyan">
                {user.role === 'admin' ? 'Administrator' : 'Operator'}
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900">
              <UserIcon className="h-4 w-4 text-neon-cyan" />
            </div>
          </div>

          <button
            aria-label="Logout"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-500 transition hover:border-red-300/50 hover:text-red-300"
            onClick={onLogout}
            type="button"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.button
              aria-label="Close notifications"
              className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              type="button"
            />
            <motion.aside
              animate={{ x: 0 }}
              className="fixed right-0 top-0 z-50 flex h-screen w-[390px] flex-col border-l border-cyan-300/20 bg-[#020617]/96 p-5 shadow-[-24px_0_60px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              exit={{ x: '100%' }}
              initial={{ x: '100%' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <div className="mb-4 flex shrink-0 items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-[#00E5FF]" />
                    <h2 className="text-2xl font-bold text-white">Notifications</h2>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-400">{unreadCount} unread alerts</p>
                </div>
                <button
                  className="rounded-lg border border-white/10 bg-slate-950/70 p-2 text-slate-400 transition hover:border-red-300/50 hover:text-red-300"
                  onClick={() => setDrawerOpen(false)}
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
                {notifications.map((item) => (
                  <DrawerItem item={item} key={item.id} onMarkRead={onMarkRead} />
                ))}
              </div>

              <div className="mt-4 shrink-0 border-t border-white/10 pt-4">
                <button
                  className="w-full rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-[#00E5FF] transition hover:bg-cyan-300/20"
                  onClick={onMarkAllRead}
                  type="button"
                >
                  Mark All Read
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
