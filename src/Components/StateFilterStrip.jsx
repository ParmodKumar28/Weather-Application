import React from 'react';

const POPULAR_INDIAN_STATES = [
  { name: "All States", code: "" },
  { name: "Maharashtra", code: "16" },
  { name: "Delhi", code: "07" },
  { name: "Punjab", code: "23" },
  { name: "Karnataka", code: "19" },
  { name: "Tamil Nadu", code: "25" },
  { name: "Uttar Pradesh", code: "36" },
  { name: "Gujarat", code: "09" },
  { name: "Kerala", code: "13" },
  { name: "West Bengal", code: "28" },
  { name: "Rajasthan", code: "24" },
  { name: "Haryana", code: "10" },
  { name: "Telangana", code: "40" },
];

const StateFilterStrip = ({ selectedState, searchTerm, handleStateSelect }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="text-xs font-mono-code uppercase tracking-wider font-black text-slate-900 drop-shadow-2xs">
          🇮🇳 Indian States Directory Filter:
        </span>
        {selectedState && (
          <button 
            onClick={() => handleStateSelect({ name: '', code: '' })} 
            className="text-xs text-blue-600 hover:underline font-bold"
          >
            Reset State Filter
          </button>
        )}
      </div>
      <div className="flex items-center gap-2.5 overflow-x-auto scroll-smooth py-2 px-1 no-scrollbar">
        {POPULAR_INDIAN_STATES.map((st) => {
          const isSel = selectedState === st.name || (st.code === '' && !selectedState && !searchTerm);
          return (
            <button
              key={st.name}
              onClick={() => handleStateSelect(st)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs transition-all border flex-shrink-0 ${
                isSel
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white font-bold shadow-md shadow-blue-500/20'
                  : 'bg-white/90 backdrop-blur-md border-slate-300 text-slate-900 font-bold hover:border-blue-400 hover:bg-white shadow-2xs'
              }`}
            >
              {st.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StateFilterStrip;
