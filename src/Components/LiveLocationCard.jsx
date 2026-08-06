import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationArrow, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const LiveLocationCard = ({ userLocation }) => {
  if (!userLocation) return null;

  return (
    <div className="max-w-3xl mx-auto mb-6">
      <Link
        to={`/weather/${userLocation.lat}/${userLocation.lon}?name=${encodeURIComponent(userLocation.name || 'My Location')}&country=${encodeURIComponent(userLocation.country || '')}&admin1=${encodeURIComponent(userLocation.state || '')}`}
        className="liquid-glass-card rounded-2xl p-4 sm: gap-2 flex items-center justify-between group hover:border-blue-500 shadow-md transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <FontAwesomeIcon icon={faLocationArrow} className="text-lg animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-slate-950 group-hover:text-blue-600 transition-colors">
                {userLocation.formatted || userLocation.name || 'Your Live Current Location'}
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full border border-emerald-200">GPS</span>
            </div>
            <span className="text-xs font-mono-code font-semibold text-slate-600">
              {`${userLocation.lat.toFixed(2)}° N, ${userLocation.lon.toFixed(2)}° E`}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
          <span>View Weather</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </div>
      </Link>
    </div>
  );
};

export default LiveLocationCard;
