import React, { useState } from 'react';
import { Shield, Cpu, Lock, User as UserIcon, AlertTriangle } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');

  const handleLogin = (e, presetRole = null) => {
    if (e) e.preventDefault();
    setError('');

    let finalEmail = email;
    let finalPassword = password;
    let role = '';
    let name = '';

    if (presetRole === 'admin') {
      finalEmail = 'admin@biovolt.ai';
      finalPassword = 'admin123';
      role = 'admin';
      name = 'Director Jarvis';
    } else if (presetRole === 'user') {
      finalEmail = 'user@biovolt.ai';
      finalPassword = 'user123';
      role = 'user';
      name = 'Operator Hemus';
    } else {
      if (!email || !password) {
        setError('CRITICAL: ACCESS CREDENTIALS REQUIRED.');
        return;
      }
      if (email === 'admin@biovolt.ai' && password === 'admin123') {
        role = 'admin';
        name = 'Director Jarvis';
      } else if (email === 'user@biovolt.ai' && password === 'user123') {
        role = 'user';
        name = 'Operator Hemus';
      } else {
        setError('DECRYPTION FAILURE: INVALID ACCESS DECAL.');
        return;
      }
    }

    setLoading(true);
    const steps = [
      'INITIALIZING HANDSHAKE MATRIX...',
      'DECRYPTING SECURITY TOKEN...',
      'CONNECTING BIOGAS TELEMETRY PIPE...',
      'SYNCING ORBITAL TELEMETRY DATABASE...',
      'ACCESS GRANTED. BOOTING CORE...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setLoadingText(steps[currentStep]);
        currentStep++;
      } else {
        clearInterval(interval);
        setLoading(false);
        onLogin({ email: finalEmail, role, name });
      }
    }, 450);
  };

  return (
    <div className="relative w-screen h-screen flex items-center justify-center bg-biovolt-bg overflow-hidden font-sans scanlines">
      {/* Background Grid */}
      <div className="cyber-grid" />

      {/* Futuristic Ambient Glow Rings */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-neon-cyan/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-neon-green/5 blur-3xl" />

      {/* Main Container */}
      <div className="relative w-full max-w-md p-8 glass-panel border border-slate-800/80 shadow-2xl relative z-10 flex flex-col justify-between select-none tech-border">
        
        {/* Top Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-full bg-slate-900 border border-slate-700/60 shadow-inner-glow mb-3">
            <Cpu className="w-8 h-8 text-neon-cyan animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold tracking-[0.2em] text-white">
            BIO<span className="text-neon-green">VOLT</span>
          </h1>
          <p className="text-[9px] font-mono tracking-widest text-slate-400 mt-1 uppercase">
            Telemetry Node v2.0 // AI-IOT Secure Gateway
          </p>
        </div>

        {loading ? (
          /* High Tech Loading Screen */
          <div className="flex flex-col items-center justify-center py-10">
            <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-neon-cyan border-r-neon-green rounded-full animate-spin" />
              <Shield className="w-8 h-8 text-neon-green animate-pulse" />
            </div>
            <p className="text-[10px] font-mono text-neon-cyan tracking-wider animate-pulse-fast text-center">
              {loadingText}
            </p>
            <div className="w-full bg-slate-900 h-1 mt-4 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-neon-cyan to-neon-green h-full rounded-full animate-[loading-bar_2s_ease-out_infinite]" style={{width: '60%'}} />
            </div>
          </div>
        ) : (
          /* Login Form */
          <form onSubmit={(e) => handleLogin(e)} className="space-y-4">
            
            {error && (
              <div className="p-3 bg-red-950/40 border border-neon-red/50 text-[11px] font-mono text-neon-red rounded flex items-center gap-2 glow-red shadow-glow-red">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Node operator email
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@biovolt.ai"
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-neon-cyan/80 focus:outline-none rounded text-xs text-white font-mono placeholder-slate-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">
                Security keycode
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-neon-cyan/80 focus:outline-none rounded text-xs text-white font-mono placeholder-slate-600 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-slate-900 to-slate-850 hover:from-neon-cyan/20 hover:to-neon-green/20 border border-slate-700/80 hover:border-neon-green/60 text-xs font-mono font-bold tracking-widest text-slate-200 hover:text-white rounded transition-all shadow-md active:scale-[0.99] uppercase"
            >
              Request Access Deck
            </button>

            {/* Quick Login Section */}
            <div className="pt-4 border-t border-slate-800/60 mt-4">
              <p className="text-[9px] font-mono text-center text-slate-500 tracking-wider uppercase mb-2">
                Judge & Investor Quick Access
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleLogin(null, 'admin')}
                  className="py-1.5 bg-slate-900/80 border border-neon-cyan/30 hover:border-neon-cyan/80 text-[10px] font-mono text-neon-cyan hover:bg-neon-cyan/10 rounded tracking-wider transition-all"
                >
                  ADMIN GATE
                </button>
                <button
                  type="button"
                  onClick={() => handleLogin(null, 'user')}
                  className="py-1.5 bg-slate-900/80 border border-neon-green/30 hover:border-neon-green/80 text-[10px] font-mono text-neon-green hover:bg-neon-green/10 rounded tracking-wider transition-all"
                >
                  USER GATE
                </button>
              </div>
            </div>

          </form>
        )}

        {/* Footer */}
        <div className="text-center mt-6 pt-4 border-t border-slate-900">
          <p className="text-[8px] font-mono text-slate-600 tracking-wider">
            WARNING: SYSTEM TELEMETRY IS MONITORED. UNAUTHORIZED CONNECTIONS LOGGED BY IP.
          </p>
        </div>
      </div>
    </div>
  );
}
