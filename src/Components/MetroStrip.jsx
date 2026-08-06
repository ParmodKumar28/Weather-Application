import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationArrow } from '@fortawesome/free-solid-svg-icons';

const FEATURED_METROS = [
  { name: "Mumbai", query: "Mumbai" },
  { name: "New Delhi", query: "Delhi" },
  { name: "Bengaluru", query: "Bengaluru" },
  { name: "Hyderabad", query: "Hyderabad" },
  { name: "Chennai", query: "Chennai" },
  { name: "Kolkata", query: "Kolkata" },
];

const MetroStrip = ({ searchTerm, handleSearch, detectLocation, geoLoading }) => {
  return (
    <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2 mb-6">
      <button
        onClick={detectLocation}
        disabled={geoLoading}
        className="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-500 shadow-sm flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <FontAwesomeIcon icon={faLocationArrow} className={geoLoading ? "animate-spin" : "animate-pulse"} />
        <span>{geoLoading ? "Detecting GPS..." : "Detect My Location"}</span>
      </button>

      <span className="text-[11px] font-mono-code uppercase font-black text-slate-900 mx-1 drop-shadow-2xs">Metros:</span>
      {FEATURED_METROS.map((metro) => {
        const isActive = searchTerm.toLowerCase() === metro.query.toLowerCase();
        return (
          <button
            key={metro.name}
            onClick={() => handleSearch(isActive ? '' : metro.query)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              isActive
                ? 'bg-slate-950 border-slate-950 text-white shadow-xs'
                : 'bg-white/90 backdrop-blur-md border-slate-300 text-slate-900 hover:border-blue-400 hover:bg-white shadow-2xs'
            }`}
          >
            {metro.name}
          </button>
        );
      })}
    </div>
  );
};

export default MetroStrip;
