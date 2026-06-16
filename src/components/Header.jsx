import React, { useState, useEffect } from 'react';
import { Bell, User as UserIcon, LogOut, Radio, Cpu } from 'lucide-react';

export default function Header({ user, onLogout, onToggleNotifications, notificationCount, hasUnread }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    const options = { year: 'numeric', month: 'short', day: '2-digit' };
    return date.toLocaleDateString('en-US', options).toUpperCase();
  };

  const formatTime = (date) => {
    return date.toTimeString().split(' ')[0];
  };

  return (
    <header className="h-16 w-full shrink-0 bg-biovolt-card border-b border-slate-800 flex items-center justify-between px-6 select-none relative z-40 tech-border shadow-md">
      {/* Left: Branding */}
      <div className="flex items-center gap-3 w-1/4">
        <div className="flex items-center justify-center w-8 h-8 rounded bg-gradient-to-br from-neon-cyan/20 to-neon-green/20 border border-neon-cyan/40 shadow-inner-glow">
          <Cpu className="w-4 h-4 text-neon-green" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-[0.15em] text-white text-base">BIO<span className="text-neon-green">VOLT</span></span>
            <span className="bg-slate-900 border border-slate-700 text-[8px] font-mono text-neon-cyan px-1.5 py-0.5 rounded tracking-widest uppercase">
              v2.0 AI-IOT
            </span>
          </div>
          <p className="text-[8px] font-mono text-slate-500 tracking-wider uppercase">SECURED CORE TELEMETRY</p>
        </div>
      </div>

      {/* Center: System Title */}
      <div className="text-center w-2/4">
        <div className="flex items-center justify-center gap-2">
          <Radio className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
          <h2 className="text-xs font-extrabold tracking-[0.25em] text-slate-100 uppercase">
            Smart Biogas Monitoring System
          </h2>
        </div>
        <p className="text-[9px] font-mono text-neon-green/80 tracking-widest uppercase mt-0.5 glow-text-green">
          Anaerobic Methanogenesis Telemetry Matrix
        </p>
      </div>

      {/* Right: Date, Time, Notifications, Profile */}
      <div className="flex items-center justify-end gap-5 w-1/4">
        {/* Date and Time telemetry */}
        <div className="text-right font-mono border-r border-slate-800 pr-5 hidden md:block">
          <div className="text-[10px] text-slate-400 tracking-wider">{formatDate(time)}</div>
          <div className="text-[11px] text-neon-cyan font-bold tracking-widest">{formatTime(time)}</div>
        </div>

        {/* Notification Bell (Only Admin can interact / see count) */}
        {user.role === 'admin' ? (
          <button
            onClick={onToggleNotifications}
            className="relative p-2 rounded bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-neon-cyan/60 text-slate-300 hover:text-neon-cyan transition-all group"
          >
            <Bell className="w-4 h-4" />
            {hasUnread && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-neon-red rounded-full animate-ping" />
            )}
            {hasUnread && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-neon-red rounded-full" />
            )}
          </button>
        ) : (
          <div className="p-2 rounded bg-slate-950/20 border border-slate-900/50 text-slate-600 cursor-not-allowed group">
            <Bell className="w-4 h-4 opacity-30" />
          </div>
        )}

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[11px] font-bold text-white tracking-wide">{user.name}</div>
            <div className="text-[8px] font-mono tracking-widest uppercase text-neon-cyan">
              {user.role === 'admin' ? 'SECURE_ADMIN' : 'FIELD_OPERATOR'}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 shadow-inner">
              <UserIcon className="w-4 h-4 text-neon-cyan" />
            </div>
            <button
              onClick={onLogout}
              className="p-2 rounded hover:bg-red-950/40 border border-transparent hover:border-neon-red/40 text-slate-500 hover:text-neon-red transition-all"
              title="Logout session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
