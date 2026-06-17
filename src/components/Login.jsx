import React, { useState } from "react";
import {
  Cpu,
  Lock,
  User as UserIcon,
  AlertTriangle,
  Loader2,
} from "lucide-react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [loadingText, setLoadingText] = useState("");

  const handleLogin = (e, presetRole = null) => {
    if (e) e.preventDefault();

    setError("");

    let finalEmail = email;
    let finalPassword = password;

    let role = "";
    let name = "";

    if (presetRole === "admin") {
      finalEmail = "admin@biovolt.ai";
      finalPassword = "admin123";

      role = "admin";
      name = "Administrator";
    }

    else if (presetRole === "user") {
      finalEmail = "user@biovolt.ai";
      finalPassword = "user123";

      role = "user";
      name = "User";
    }

    else {

      if (!email || !password) {
        setError("Please enter email and password.");
        return;
      }

      if (
        email === "admin@biovolt.ai" &&
        password === "admin123"
      ) {
        role = "admin";
        name = "Administrator";
      }

      else if (
        email === "user@biovolt.ai" &&
        password === "user123"
      ) {
        role = "user";
        name = "User";
      }

      else {
        setError("Invalid email or password.");
        return;
      }
    }

    setLoading(true);

    const steps = [
      "Authenticating User...",
      "Connecting to Biogas Monitoring Server...",
      "Loading Dashboard...",
      "Synchronizing Sensor Data...",
      "Access Granted"
    ];

    let i = 0;

    const interval = setInterval(() => {

      if (i < steps.length) {

        setLoadingText(steps[i]);

        i++;

      } else {

        clearInterval(interval);

        setLoading(false);

        onLogin({
          email: finalEmail,
          role,
          name
        });
      }

    }, 500);
  };

  return (

    <div className="w-screen h-screen bg-biovolt-bg flex items-center justify-center overflow-hidden relative">

      {/* Background Glow */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-green-500/10 blur-3xl rounded-full"></div>

      {/* Login Card */}

      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-slate-800 shadow-2xl z-10">

        {/* Logo */}

        <div className="text-center mb-8">

          <div className="inline-flex p-4 rounded-full bg-slate-900 border border-slate-700 mb-4">

            <Cpu className="w-8 h-8 text-cyan-400" />

          </div>

          <h1 className="text-3xl font-bold text-white">

            BIO

            <span className="text-green-400">

              VOLT

            </span>

          </h1>

          <p className="text-sm text-slate-400 mt-2">

            Smart Biogas Monitoring System

          </p>

          <p className="text-xs text-slate-500">

            AI-IoT Based Anaerobic Digestion Platform

          </p>

        </div>

        {

          loading ?

            (

              <div className="flex flex-col items-center py-10">

                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-5" />

                <p className="text-sm text-cyan-300">

                  {loadingText}

                </p>

              </div>

            )

            :

            (

              <form
                onSubmit={handleLogin}
                className="space-y-5"
              >

                {

                  error &&

                  <div className="flex items-center gap-2 bg-red-900/20 border border-red-500/30 text-red-300 p-3 rounded-lg text-sm">

                    <AlertTriangle className="w-4 h-4" />

                    {error}

                  </div>

                }

                {/* Email */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">

                    Email Address

                  </label>

                  <div className="relative">

                    <UserIcon className="absolute left-3 top-3 w-4 h-4 text-slate-500" />

                    <input

                      type="email"

                      value={email}

                      onChange={(e) => setEmail(e.target.value)}

                      placeholder="admin@biovolt.ai"

                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-400"

                    />

                  </div>

                </div>

                {/* Password */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">

                    Password

                  </label>

                  <div className="relative">

                    <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />

                    <input

                      type="password"

                      value={password}

                      onChange={(e) => setPassword(e.target.value)}

                      placeholder="••••••••"

                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-400"

                    />

                  </div>

                </div>

                {/* Sign In */}

                <button

                  type="submit"

                  className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-green-500 text-black font-semibold hover:opacity-90 transition"

                >

                  Sign In

                </button>

                {/* Demo Accounts */}

                <div className="border-t border-slate-800 pt-5">

                  <p className="text-xs text-slate-400 mb-3">

                    Demo Accounts

                  </p>

                  <div className="grid grid-cols-2 gap-3">

                    <button

                      type="button"

                      onClick={() => handleLogin(null, "admin")}

                      className="py-2 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"

                    >

                      Admin Login

                    </button>

                    <button

                      type="button"

                      onClick={() => handleLogin(null, "user")}

                      className="py-2 rounded-lg border border-green-500/30 text-green-400 hover:bg-green-500/10"

                    >

                      User Login

                    </button>

                  </div>

                </div>

              </form>

            )

        }

        {/* Footer */}

        <div className="text-center mt-8 border-t border-slate-800 pt-4">

          <p className="text-xs text-slate-500">

            © 2026 BIOVOLT

          </p>

          <p className="text-[11px] text-slate-600 mt-1">

            Sustainable Energy Through Intelligent Monitoring

          </p>

        </div>

      </div>

    </div>

  );
}
