import React from 'react';

const HeroBanner = () => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-8">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-200 text-xs font-extrabold text-blue-800 mb-3 shadow-2xs backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
        <span>LIVE WEATHER DIRECTORY</span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 mb-3 drop-shadow-2xs">
        Explore Cities & <span className="text-blue-600">Indian States</span>
      </h1>
      <p className="text-slate-900 text-sm sm:text-base font-semibold leading-relaxed drop-shadow-2xs">
        Select an Indian state or search any global city to inspect real-time forecasts, temperature range, and humidity details.
      </p>
    </div>
  );
};

export default HeroBanner;
