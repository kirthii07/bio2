import React, { useState } from 'react';
import { ShieldCheck, HardDrive, Wifi, Radio, Server, Activity, Wrench, Calendar, Plus, Trash2, CheckCircle2, User, Key } from 'lucide-react';

export default function Admin() {
  // Local state for User Management
  const [users, setUsers] = useState([
    { id: 1, name: 'Director Jarvis', email: 'admin@biovolt.ai', role: 'admin', activity: 'Secured Gateway Booted' },
    { id: 2, name: 'Operator Hemus', email: 'user@biovolt.ai', role: 'user', activity: 'Slurry pH Calibrated' },
    { id: 3, name: 'Analyst Stark', email: 'stark@biovolt.ai', role: 'user', activity: 'Yield CSV exported' }
  ]);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('user');
  const [actionAlert, setActionAlert] = useState(null);

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const newUser = {
      id: Date.now(),
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      activity: 'Account Configured'
    };

    setUsers([...users, newUser]);
    setNewUserName('');
    setNewUserEmail('');
    
    triggerAlert(`USER REGISTRY MODIFIED`, `Created login channel for ${newUserName}.`);
  };

  const handleDeleteUser = (id, name) => {
    setUsers(users.filter(u => u.id !== id));
    triggerAlert(`USER REGISTRY TERMINATED`, `Terminated access deck for ${name}.`);
  };

  const triggerAlert = (title, msg) => {
    setActionAlert({ title, msg });
    setTimeout(() => setActionAlert(null), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full w-full overflow-hidden p-1 select-none relative">
      
      {/* Alert banner for admin actions */}
      {actionAlert && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 glass-panel border-neon-cyan/60 px-4 py-2 bg-slate-950/95 shadow-glow-cyan text-neon-cyan flex items-center gap-2 font-mono text-[9px] tracking-wider animate-[slide-down_0.2s_ease-out]">
          <Activity className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
          <div>
            <strong>{actionAlert.title}</strong>: {actionAlert.msg}
          </div>
        </div>
      )}

      {/* Left Column: System Health + Predictive Maintenance */}
      <div className="flex flex-col gap-4 h-full min-h-0">
        
        {/* System Health Module */}
        <div className="glass-panel p-4 shrink-0 bg-biovolt-glass/40 relative tech-border">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            ADMIN_SYS_HEALTH
          </div>
          <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block border-b border-slate-900 pb-1.5 mb-3">
            • CORE SYSTEM INTEGRITY
          </span>

          <div className="grid grid-cols-5 gap-3 text-center">
            {/* Health Block 1 */}
            <div className="bg-slate-950/60 p-2 border border-slate-900 rounded">
              <ShieldCheck className="w-5 h-5 text-neon-green mx-auto mb-1" />
              <span className="text-[7px] font-mono text-slate-500 block">INTEGRITY</span>
              <span className="text-[9px] font-mono text-neon-green font-bold block mt-0.5">SECURE</span>
            </div>
            
            {/* Health Block 2 */}
            <div className="bg-slate-950/60 p-2 border border-slate-900 rounded">
              <HardDrive className="w-5 h-5 text-neon-cyan mx-auto mb-1 animate-pulse" />
              <span className="text-[7px] font-mono text-slate-500 block">CLOUD SYNC</span>
              <span className="text-[9px] font-mono text-neon-cyan font-bold block mt-0.5">ONLINE</span>
            </div>

            {/* Health Block 3 */}
            <div className="bg-slate-950/60 p-2 border border-slate-900 rounded">
              <Server className="w-5 h-5 text-neon-green mx-auto mb-1" />
              <span className="text-[7px] font-mono text-slate-500 block">DATABASE</span>
              <span className="text-[9px] font-mono text-neon-green font-bold block mt-0.5">STABLE</span>
            </div>

            {/* Health Block 4 */}
            <div className="bg-slate-950/60 p-2 border border-slate-900 rounded">
              <Radio className="w-5 h-5 text-neon-cyan mx-auto mb-1 animate-pulse" />
              <span className="text-[7px] font-mono text-slate-500 block">SENSORS</span>
              <span className="text-[9px] font-mono text-neon-cyan font-bold block mt-0.5">36/36 OK</span>
            </div>

            {/* Health Block 5 */}
            <div className="bg-slate-950/60 p-2 border border-slate-900 rounded">
              <Wifi className="w-5 h-5 text-neon-green mx-auto mb-1" />
              <span className="text-[7px] font-mono text-slate-500 block">NETWORK</span>
              <span className="text-[9px] font-mono text-neon-green font-bold block mt-0.5">14.8 ms</span>
            </div>
          </div>
        </div>

        {/* Predictive Maintenance Module */}
        <div className="glass-panel p-4 flex-1 min-h-0 bg-biovolt-glass/40 relative tech-border flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            ADMIN_PREDICT_MAINT
          </div>
          <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block border-b border-slate-900 pb-1.5 mb-3 shrink-0">
            • AI PREDICTIVE MAINTENANCE CHECKLIST
          </span>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            
            {/* Item 1: Scrubber */}
            <div className="bg-slate-950/40 border border-slate-900 rounded p-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-white font-mono uppercase">Desulfurization Scrubber</span>
                <span className="text-[9px] font-mono text-neon-green font-bold">HEALTH: 92%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-neon-green h-full" style={{ width: '92%' }} />
              </div>
              <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 mt-2">
                <span className="flex items-center gap-1"><Calendar className="w-2.5 h-2.5" /> RUL: 284 DAYS</span>
                <span className="text-neon-cyan">REPLACE FILTER MEDIA AT 40%</span>
              </div>
            </div>

            {/* Item 2: Motor */}
            <div className="bg-slate-950/40 border border-slate-900 rounded p-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-white font-mono uppercase">Agitator Slurry Motor</span>
                <span className="text-[9px] font-mono text-neon-yellow font-bold">HEALTH: 74%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-neon-yellow h-full" style={{ width: '74%' }} />
              </div>
              <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 mt-2">
                <span className="flex items-center gap-1"><Calendar className="w-2.5 h-2.5" /> RUL: 122 DAYS</span>
                <span className="text-neon-yellow">BEARING LUBRICATION IN 30 DAYS</span>
              </div>
            </div>

            {/* Item 3: Safety Valve */}
            <div className="bg-slate-950/40 border border-slate-900 rounded p-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-white font-mono uppercase">Overpressure Release Valve</span>
                <span className="text-[9px] font-mono text-neon-green font-bold">HEALTH: 98%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-neon-green h-full" style={{ width: '98%' }} />
              </div>
              <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-500 mt-2">
                <span className="flex items-center gap-1"><Calendar className="w-2.5 h-2.5" /> RUL: 450 DAYS</span>
                <span className="text-neon-cyan">CALIBRATION PASS VALID</span>
              </div>
            </div>

          </div>

          <div className="mt-2 text-[8px] font-mono text-slate-500 tracking-wide border-t border-slate-900 pt-2 shrink-0">
            *RUL: Remaining Useful Life computed by Agitator Current Telemetry and H₂S Sensor spikes.
          </div>
        </div>

      </div>

      {/* Right Column: User Management + Future Scope Timeline */}
      <div className="flex flex-col gap-4 h-full min-h-0">
        
        {/* User Management Module */}
        <div className="glass-panel p-4 shrink-0 bg-biovolt-glass/40 relative tech-border flex flex-col justify-between h-[52%]">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            ADMIN_USER_MGR
          </div>
          <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block border-b border-slate-900 pb-1.5 mb-2 shrink-0">
            • USER MATRIX MANAGEMENT
          </span>

          {/* User List */}
          <div className="flex-1 overflow-y-auto mb-3 border border-slate-900 bg-slate-950/30 rounded p-1">
            <table className="w-full text-left font-mono text-[9px]">
              <thead>
                <tr className="border-b border-slate-900 text-slate-500">
                  <th className="pb-1">OPERATOR</th>
                  <th className="pb-1">ROLE</th>
                  <th className="pb-1">LAST ACTIVITY</th>
                  <th className="pb-1 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-slate-900/50 hover:bg-slate-900/40">
                    <td className="py-1.5 text-white flex items-center gap-1">
                      <User className="w-3 h-3 text-neon-cyan" />
                      <div>
                        <div>{u.name}</div>
                        <div className="text-[7.5px] text-slate-500">{u.email}</div>
                      </div>
                    </td>
                    <td className="py-1.5 text-neon-cyan font-bold uppercase">{u.role}</td>
                    <td className="py-1.5 text-slate-400">{u.activity}</td>
                    <td className="py-1.5 text-right">
                      {u.id !== 1 ? (
                        <button
                          onClick={() => handleDeleteUser(u.id, u.name)}
                          className="p-1 border border-slate-800 hover:border-neon-red/60 text-slate-500 hover:text-neon-red rounded transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      ) : (
                        <span className="text-[7px] text-slate-600 uppercase">SYS_LOCK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Create User Form */}
          <form onSubmit={handleCreateUser} className="grid grid-cols-12 gap-2 border-t border-slate-900 pt-2 shrink-0">
            <div className="col-span-5">
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Operator Name"
                className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-[9px] font-mono text-white placeholder-slate-600 focus:outline-none focus:border-neon-cyan"
              />
            </div>
            <div className="col-span-4">
              <input
                type="email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-[9px] font-mono text-white placeholder-slate-600 focus:outline-none focus:border-neon-cyan"
              />
            </div>
            <div className="col-span-2">
              <select
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value)}
                className="w-full px-1.5 py-1 bg-slate-950 border border-slate-800 rounded text-[9px] font-mono text-slate-300 focus:outline-none"
              >
                <option value="user">USER</option>
                <option value="admin">ADMIN</option>
              </select>
            </div>
            <div className="col-span-1 text-right">
              <button
                type="submit"
                className="p-1.5 bg-slate-900 border border-slate-800 hover:border-neon-green/60 text-slate-300 hover:text-neon-green rounded transition-all w-full flex items-center justify-center"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

        {/* Future Scope roadmap timeline */}
        <div className="glass-panel p-4 flex-1 min-h-0 bg-biovolt-glass/40 relative tech-border flex flex-col justify-between h-[48%]">
          <div className="absolute top-0 right-0 p-1 border-b border-l border-slate-800 bg-slate-900/50 text-[7px] font-mono text-slate-500 tracking-wider">
            ADMIN_ROADMAP_SCOPE
          </div>
          <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block border-b border-slate-900 pb-1.5 mb-2.5 shrink-0">
            • FUTURE RESEARCH & roadmap timeline
          </span>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 font-mono text-[8.5px]">
            {/* Timeline nodes */}
            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-neon-green font-bold">✓</span>
              <span className="text-slate-400">Phase 01:</span>
              <strong className="text-white">Solar Powered Backups</strong>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-neon-green font-bold">✓</span>
              <span className="text-slate-400">Phase 02:</span>
              <strong className="text-white">AI Methane Leakage Detection</strong>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-neon-cyan font-bold">»</span>
              <span className="text-slate-400">Phase 03:</span>
              <strong className="text-white">Automatic Feedstock Loading Machine</strong>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-slate-600 font-bold">·</span>
              <span className="text-slate-500">Phase 04:</span>
              <span className="text-slate-500">Carbon Credit Blockchain Integration</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-slate-600 font-bold">·</span>
              <span className="text-slate-500">Phase 05:</span>
              <span className="text-slate-500">Mobile Operator Control Panels (iOS/Android)</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/40 border border-slate-900 p-1 px-2.5 rounded">
              <span className="text-slate-600 font-bold">·</span>
              <span className="text-slate-500">Phase 06:</span>
              <span className="text-slate-500">Edge AI optimization algorithms [Nvidia Jetson]</span>
            </div>
          </div>

          <div className="mt-2 text-[8px] text-slate-600 uppercase shrink-0">
            System Kernel: Biovolt-Core compiled at 2026-06-15T21:12:48+05:30.
          </div>
        </div>

      </div>

    </div>
  );
}
