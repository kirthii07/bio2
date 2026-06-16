import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Activity, BarChart2, ShieldAlert, Cpu, LogOut } from 'lucide-react';
import Login from './components/Login';
import Header from './components/Header';
import NotificationPanel from './components/NotificationPanel';

// View Tabs imports
import Overview from './tabs/Overview';
import Monitoring from './tabs/Monitoring';
import Analytics from './tabs/Analytics';
import Admin from './tabs/Admin';

export default function App() {
  // Authentication state
  const [user, setUser] = useState(null);

  // Active view tab state
  const [activeTab, setActiveTab] = useState('overview');

  // Real-time fluctuating IoT telemetry values
  const [telemetry, setTelemetry] = useState({
    p1: 2.14,
    p2: 1.89,
    ph: 7.21,
    temperature: 37.4,
    methane: 68.2,
    plantHealth: 94.0
  });

  // Notifications alerts matrix (Admin only)
  const [notifications, setNotifications] = useState([
    { id: 1, severity: 'critical', title: '⚠ High Pressure Alert', message: 'Reactor P1 pressure exceeded critical thresh: 4.12 bar.', time: '14:23', read: false },
    { id: 2, severity: 'warning', title: '⚠ Temperature Drift', message: 'Digester slurry temperature drift detected: 39.8°C.', time: '13:45', read: false },
    { id: 3, severity: 'critical', title: '⚠ Methane Leakage', message: 'Methane fraction dropped below 52% in scrubber manifold.', time: '12:10', read: false },
    { id: 4, severity: 'warning', title: '⚠ Maintenance Required', message: 'Agitator slurry motor drawing excessive current: bearing load alert.', time: '11:05', read: false },
    { id: 5, severity: 'success', title: '✓ Cloud Sync Success', message: 'Synced 1,280 telemetric packets to Biovolt Global Edge.', time: '10:00', read: false }
  ]);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Slow simulated telemetry loop (simulates real-world sensor fluctuations)
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      setTelemetry(prev => {
        // Safe mesophilic boundaries fluctuations
        const dp1 = (Math.random() - 0.5) * 0.15;
        const dp2 = (Math.random() - 0.5) * 0.12;
        const dph = (Math.random() - 0.5) * 0.04;
        const dtemp = (Math.random() - 0.5) * 0.2;
        const dch4 = (Math.random() - 0.5) * 0.4;
        const dhealth = (Math.random() - 0.5) * 0.3;

        return {
          p1: Math.min(Math.max(prev.p1 + dp1, 1.2), 4.8),
          p2: Math.min(Math.max(prev.p2 + dp2, 1.0), 4.6),
          ph: Math.min(Math.max(prev.ph + dph, 5.8), 8.5),
          temperature: Math.min(Math.max(prev.temperature + dtemp, 32.0), 43.0),
          methane: Math.min(Math.max(prev.methane + dch4, 48.0), 78.0),
          plantHealth: Math.min(Math.max(prev.plantHealth + dhealth, 60.0), 99.0)
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [user]);

  // Auth methods
  const handleLogin = (operator) => {
    setUser(operator);
    setActiveTab('overview');
  };

  const handleLogout = () => {
    setUser(null);
    setIsNotificationsOpen(false);
  };

  // Notification methods
  const handleMarkAllRead = () => {
    setNotifications([]);
  };

  const handleMarkRead = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const hasUnread = unreadNotifications.length > 0;

  // Render Login page if not authenticated
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Navigation Items according to role permissions
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Monitoring', icon: Activity },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  // Admin role gets the Admin tab in addition
  if (user.role === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin Panel', icon: ShieldAlert });
  }

  // Active component display mapping
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview telemetry={telemetry} />;
      case 'monitoring':
        return <Monitoring user={user} />;
      case 'analytics':
        return <Analytics />;
      case 'admin':
        return user.role === 'admin' ? <Admin /> : <Overview telemetry={telemetry} />;
      default:
        return <Overview telemetry={telemetry} />;
    }
  };

  return (
    <div className="relative h-screen w-screen bg-biovolt-bg overflow-hidden flex flex-col font-sans scanlines">
      {/* Background cyber grid */}
      <div className="cyber-grid" />

      {/* Top Navbar Header */}
      <Header 
        user={user} 
        onLogout={handleLogout} 
        onToggleNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        notificationCount={unreadNotifications.length}
        hasUnread={hasUnread}
      />

      {/* Main Body */}
      <div className="flex-1 w-full min-h-0 flex flex-col relative z-20 px-6 py-4">
        
        {/* Navigation Tab Bar (Siemens SCADA Cyberpunk layout) */}
        <div className="flex justify-between items-center bg-slate-950/60 border border-slate-800 p-1 rounded-lg shrink-0 mb-4 select-none">
          <div className="flex gap-2">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsNotificationsOpen(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded font-mono text-[10px] tracking-widest uppercase transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-green/20 border border-neon-cyan/50 text-white shadow-inner-glow' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-neon-cyan animate-pulse' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pr-3 font-mono text-[8.5px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
              SYSTEM METRICS: DECRYPTING STREAM
            </span>
            <span className="text-slate-700">|</span>
            <span className="uppercase text-neon-cyan">
              DECK_ROLE: {user.role}
            </span>
          </div>
        </div>

        {/* Dynamic Tab Body Container with AnimatePresence */}
        <div className="flex-1 min-h-0 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Sliding Notification side-drawer panel (Admin only) */}
      {user.role === 'admin' && (
        <NotificationPanel 
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
          notifications={unreadNotifications}
          onMarkAllRead={handleMarkAllRead}
          onMarkRead={handleMarkRead}
        />
      )}
    </div>
  );
}
