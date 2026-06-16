import React from 'react';
import { X, AlertOctagon, Activity, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function NotificationPanel({ isOpen, onClose, notifications, onMarkAllRead, onMarkRead }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute right-0 top-16 h-[calc(100vh-64px)] w-80 bg-biovolt-panel border-l border-slate-800 shadow-2xl z-50 flex flex-col justify-between select-none tech-border font-sans animate-[slide-in_0.3s_ease-out]">
        
        {/* Panel Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs font-bold tracking-widest text-white uppercase">System Alarms</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <CheckCircle2 className="w-8 h-8 text-neon-green mb-2" />
              <p className="text-[10px] font-mono tracking-wider text-slate-400">ALL METHANOGENESIS CHANNELS STABLE</p>
            </div>
          ) : (
            notifications.map((item) => {
              // Custom icons and styling based on notification type/severity
              let icon = <Activity className="w-4 h-4" />;
              let borderColor = 'border-slate-800';
              let titleColor = 'text-slate-300';
              let glow = '';

              if (item.severity === 'critical') {
                icon = <AlertOctagon className="w-4 h-4 text-neon-red animate-pulse" />;
                borderColor = 'border-neon-red/40 hover:border-neon-red/80';
                titleColor = 'text-neon-red font-bold';
                glow = 'shadow-glow-red bg-red-950/20';
              } else if (item.severity === 'warning') {
                icon = <AlertOctagon className="w-4 h-4 text-neon-yellow animate-pulse" />;
                borderColor = 'border-neon-yellow/40 hover:border-neon-yellow/80';
                titleColor = 'text-neon-yellow font-bold';
                glow = 'shadow-glow-yellow bg-yellow-950/10';
              } else if (item.severity === 'info') {
                icon = <RefreshCw className="w-4 h-4 text-neon-cyan animate-spin-slow" />;
                borderColor = 'border-neon-cyan/40 hover:border-neon-cyan/80';
                titleColor = 'text-neon-cyan';
                glow = 'shadow-glow-cyan bg-cyan-950/10';
              } else if (item.severity === 'success') {
                icon = <CheckCircle2 className="w-4 h-4 text-neon-green" />;
                borderColor = 'border-neon-green/40 hover:border-neon-green/80';
                titleColor = 'text-neon-green';
                glow = 'shadow-glow-green bg-green-950/10';
              }

              return (
                <div 
                  key={item.id}
                  onClick={() => onMarkRead(item.id)}
                  className={`p-3 rounded border ${borderColor} ${glow} cursor-pointer transition-all duration-200 flex gap-3 relative overflow-hidden group`}
                >
                  {/* Subtle indicator bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                    item.severity === 'critical' ? 'bg-neon-red' :
                    item.severity === 'warning' ? 'bg-neon-yellow' :
                    item.severity === 'info' ? 'bg-neon-cyan' : 'bg-neon-green'
                  }`} />
                  
                  <div className="shrink-0 mt-0.5">{icon}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className={`text-[10px] uppercase font-mono tracking-wider ${titleColor}`}>
                        {item.title}
                      </span>
                      <span className="text-[8px] font-mono text-slate-500">{item.time}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans leading-tight">
                      {item.message}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Panel Footer */}
        {notifications.length > 0 && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/40">
            <button
              onClick={onMarkAllRead}
              className="w-full py-2 bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-neon-cyan/50 text-[10px] font-mono text-slate-300 hover:text-neon-cyan tracking-widest uppercase transition-all rounded"
            >
              Clear Alarm Node Matrix
            </button>
          </div>
        )}
      </div>
    </>
  );
}
