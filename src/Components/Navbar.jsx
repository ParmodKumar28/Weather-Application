import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faClock } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 liquid-glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 shadow-md shadow-blue-500/25 group-hover:scale-105 transition-all">
            <img src="/favicon.svg" alt="AuraSky Logo" className="w-full h-full rounded-[10px]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-slate-950 tracking-tight font-sans group-hover:text-blue-600 transition-colors">
                Aura<span className="text-blue-600">Sky</span>
              </span>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded-md border border-blue-200">
                Live
              </span>
            </div>
            <span className="text-[10px] font-mono-code font-semibold tracking-wider text-slate-700 uppercase block -mt-1">
              Atmosphere & Weather
            </span>
          </div>
        </Link>

        {/* Right Header Widget Telemetry Strip */}
        <div className="flex items-center gap-3">
          {/* Live Clock Widget */}
          <div className="hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/90 shadow-2xs">
            <FontAwesomeIcon icon={faClock} className="text-blue-600 text-xs animate-pulse" />
            <span className="text-xs font-mono-code font-bold text-slate-800 tracking-wider">
              {currentTime}
            </span>
          </div>

          {/* Quick Action Button */}
          {location.pathname !== "/" && (
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm shadow-slate-950/20"
            >
              <FontAwesomeIcon icon={faGlobe} className="text-xs" />
              <span>Home</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
