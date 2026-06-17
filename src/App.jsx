import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, AlertTriangle, LayoutDashboard, LogOut } from 'lucide-react';
import Header from './components/Header';
import Login from './components/Login';
import Faults from './tabs/Faults';
import Monitoring from './tabs/Monitoring';
import Overview from './tabs/Overview';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const [telemetry, setTelemetry] = useState({
    p1: 1.82,
    p2: 0.93,
    ph: 7.15,
    temperature: 37.4,
    methane: 62.4,
    plantHealth: 96.0,
  });

  const [notifications, setNotifications] = useState([
    { id: 1, severity: 'critical', title: 'Gas Leakage Detected', message: 'Methane concentration exceeded threshold in scrubber manifold.', category: 'gas', time: '10:42 AM', read: false },
    { id: 2, severity: 'warning', title: 'High Pressure Warning', message: 'Reactor P1 pressure is approaching the safe operating limit.', category: 'pressure', time: '09:35 AM', read: false },
    { id: 3, severity: 'info', title: 'Cloud Sync Success', message: 'All telemetry packets synced to BIOVOLT cloud successfully.', category: 'system', time: '08:15 AM', read: true },
    { id: 4, severity: 'warning', title: 'Temperature Drift', message: 'Digester slurry temperature moved outside the optimal band.', category: 'temperature', time: '07:48 AM', read: false },
    { id: 5, severity: 'critical', title: 'Sensor P2 Calibration Drift', message: 'Dome pressure sensor P2 requires recalibration before next cycle.', category: 'pressure', time: '07:20 AM', read: false },
    { id: 6, severity: 'info', title: 'All Sensors Online', message: 'All six BIOVOLT sensor nodes are reporting stable telemetry.', category: 'system', time: '06:55 AM', read: true },
    { id: 7, severity: 'warning', title: 'Scrubber Maintenance Due', message: 'Desulfurization media saturation is trending upward.', category: 'maintenance', time: '06:30 AM', read: false },
  ]);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      setTelemetry((prev) => ({
        p1: Math.min(Math.max(prev.p1 + (Math.random() - 0.5) * 0.15, 1.2), 4.8),
        p2: Math.min(Math.max(prev.p2 + (Math.random() - 0.5) * 0.12, 1.0), 4.6),
        ph: Math.min(Math.max(prev.ph + (Math.random() - 0.5) * 0.04, 5.8), 8.5),
        temperature: Math.min(Math.max(prev.temperature + (Math.random() - 0.5) * 0.2, 32.0), 43.0),
        methane: Math.min(Math.max(prev.methane + (Math.random() - 0.5) * 0.4, 48.0), 78.0),
        plantHealth: Math.min(Math.max(prev.plantHealth + (Math.random() - 0.5) * 0.3, 60.0), 99.0),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogin = (operator) => {
    setUser(operator);
    setActiveTab('overview');
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, read: true } : item)));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Monitoring & Analytics', icon: Activity },
    { id: 'faults', label: 'Faults', icon: AlertTriangle },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview telemetry={telemetry} />;
      case 'monitoring':
        return <Monitoring telemetry={telemetry} />;
      case 'faults':
        return <Faults notifications={notifications} onMarkAllRead={handleMarkAllRead} onMarkRead={handleMarkRead} />;
      default:
        return <Overview telemetry={telemetry} />;
    }
  };

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-biovolt-bg font-sans scanlines">
      <div className="cyber-grid" />

      <Header
        user={user}
        onLogout={handleLogout}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onMarkRead={handleMarkRead}
      />

      <div className="relative z-20 flex min-h-0 w-full flex-1">
        <aside className="flex w-[200px] shrink-0 select-none flex-col border-r border-slate-800/80 bg-slate-950/80 px-2 py-4 backdrop-blur-md">
          <nav className="flex flex-1 flex-col gap-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              const unreadFaults = item.id === 'faults' ? notifications.filter((notice) => !notice.read).length : 0;

              return (
                <button
                  className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'border-neon-cyan/40 bg-gradient-to-r from-neon-cyan/15 to-neon-green/10 text-white shadow-inner-glow'
                      : 'border-transparent text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  type="button"
                >
                  <IconComp className={`h-4 w-4 shrink-0 ${isActive ? 'text-neon-cyan' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                  {unreadFaults > 0 && !isActive && (
                    <span className="ml-auto flex h-4 w-4 items-center justify-center rounded-full border border-neon-red/50 bg-neon-red/20 text-[8px] font-bold text-neon-red">
                      {unreadFaults}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto border-t border-slate-800/60 pt-4">
            <div className="rounded-lg border border-slate-800/60 bg-slate-900/60 p-3">
              <p className="mb-2 font-mono text-[8px] uppercase tracking-widest text-slate-500">System Status</p>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon-green" style={{ boxShadow: '0 0 6px #00FF9D' }} />
                </span>
                <span className="font-mono text-[9px] text-neon-green">All Systems Operational</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono text-[7.5px] text-slate-600">Uptime: 1042 hrs</span>
                <span className="font-mono text-[7.5px] text-slate-600">v2.0</span>
              </div>
            </div>

            <button
              className="mt-2 flex w-full items-center gap-2 rounded-lg border border-transparent px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-slate-500 transition-all hover:border-neon-red/30 hover:bg-red-950/20 hover:text-neon-red"
              onClick={handleLogout}
              type="button"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </aside>

        <main className="relative min-h-0 min-w-0 flex-1 p-4">
          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-4 h-auto w-auto"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 8 }}
              key={activeTab}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
