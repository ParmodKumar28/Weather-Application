// Import's
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronDown } from 'react-feather';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMapMarkerAlt, faUsers, faClock, faArrowRight, faBuilding, 
  faThLarge, faList
} from '@fortawesome/free-solid-svg-icons';
import Autocomplete from './AutoComplete';
import ApiService, { INDIAN_STATES } from '../Services/ApiService';
import WeatherAtmosphereBg from './WeatherAtmosphereBg';
import HeroBanner from './HeroBanner';
import MetroStrip from './MetroStrip';
import LiveLocationCard from './LiveLocationCard';
import StateFilterStrip from './StateFilterStrip';

// Helper to format population numbers cleanly
const formatPopulation = (num) => {
  if (!num) return '-';
  if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
  return num.toLocaleString();
};

const CityTable = () => {
    // States
    const [cities, setCities] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
    const [selectedState, setSelectedState] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [userLocation, setUserLocation] = useState(null);
    const [userWeatherCondition, setUserWeatherCondition] = useState('');
    const [geoLoading, setGeoLoading] = useState(false);

    // Geolocation detection handler with high-accuracy reverse geocoding & live weather fetch
    const detectLocation = () => {
      if (!navigator.geolocation) return;
      setGeoLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const geo = await ApiService.reverseGeocode(lat, lon);
          const locationName = geo ? geo.city : 'Current Location';
          const countryName = geo ? geo.country : '';
          const stateName = geo ? geo.state : '';

          setUserLocation({ lat, lon, name: locationName, country: countryName, state: stateName, formatted: geo?.formatted });

          // Fetch Live Weather for user's location to drive dynamic background canvas
          try {
            const wData = await ApiService.fetchWeather(lat, lon);
            if (wData && wData.weather && wData.weather[0]) {
              setUserWeatherCondition(wData.weather[0].description || '');
            }
          } catch (e) {
            console.log("Could not fetch user location weather for bg:", e);
          }

          setGeoLoading(false);
        },
        (error) => {
          console.log("Geolocation permission declined or unavailable:", error);
          setGeoLoading(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    };

    useEffect(() => {
      detectLocation();
    }, []);

    // Side effect's with 300ms debounce
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            fetchCities(searchTerm);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Function to fetch all cities' data from API
    const fetchCities = async (query) => {
        try {
            const data = await ApiService.fetchAllCities(query);
            setCities(data || []);
        } catch (err) {
            console.error(err);
            setCities([]);
        } finally {
            setLoading(false);
        }
    };

    // Search handler
    const handleSearch = (term) => {
        setSearchTerm(term);
        setSelectedState('');
    };

    // State Strip Click handler
    const handleStateSelect = (stateObj) => {
        if (stateObj.code === "") {
            setSelectedState("");
            setSearchTerm("");
        } else {
            setSelectedState(stateObj.name);
            setSearchTerm(stateObj.name);
        }
    };

    // Sorting handler
    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    // Sorted and filtered cities (immutable sort)
    const sortedCities = (cities || []).slice().sort((a, b) => {
        if (sortConfig.key && a[sortConfig.key] && b[sortConfig.key]) {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
        }
        return 0;
    });

    // Return sorting indicator icon
    const renderSortIndicator = (key) => {
        if (sortConfig && sortConfig.key === key) {
            return sortConfig.direction === 'ascending' 
              ? <ChevronUp className="w-3.5 h-3.5 text-blue-600 inline ml-1" /> 
              : <ChevronDown className="w-3.5 h-3.5 text-blue-600 inline ml-1" />;
        }
        return null;
    };

// Determine time of day theme for dynamic background gradients & photography
const getTimeOfDayGlow = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) {
    // Morning Dawn
    return {
      orb1: 'from-amber-300/30 to-sky-300/25',
      orb2: 'from-sky-300/25 to-blue-200/20',
      bgImg: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80'
    };
  } else if (hour >= 11 && hour < 17) {
    // Midday
    return {
      orb1: 'from-blue-400/25 to-indigo-300/20',
      orb2: 'from-sky-300/25 to-amber-200/20',
      bgImg: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=2000&q=80'
    };
  } else if (hour >= 17 && hour < 20) {
    // Sunset
    return {
      orb1: 'from-amber-400/30 to-rose-300/25',
      orb2: 'from-purple-400/25 to-indigo-300/20',
      bgImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80'
    };
  } else {
    // Night / Twilight
    return {
      orb1: 'from-indigo-400/25 to-slate-400/20',
      orb2: 'from-sky-400/20 to-purple-300/20',
      bgImg: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=80'
    };
  }
};

    const timeTheme = getTimeOfDayGlow();

    return (
        <WeatherAtmosphereBg condition={userWeatherCondition}>
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
                {!userWeatherCondition && (
                    <>
                        {/* DYNAMIC TIME-OF-DAY ATMOSPHERIC BACKGROUND WITH BLUR & LIGHT GLASS OVERLAY */}
                        <div 
                          className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center opacity-20 blur-sm transition-all duration-1000"
                          style={{ backgroundImage: `url(${timeTheme.bgImg})` }}
                        />
                        <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-white/70 via-slate-50/50 to-white/70 backdrop-blur-xs"></div>
                        
                        <div className={`absolute -top-10 right-10 w-96 h-96 bg-gradient-to-tr ${timeTheme.orb1} rounded-full blur-3xl animate-float-glow pointer-events-none z-0`}></div>
                        <div className={`absolute top-40 -left-10 w-96 h-96 bg-gradient-to-tr ${timeTheme.orb2} rounded-full blur-3xl animate-float-glow pointer-events-none z-0`} style={{ animationDelay: '-4s' }}></div>
                    </>
                )}

                <div className="relative z-10">
                <HeroBanner />

                <MetroStrip
                  searchTerm={searchTerm}
                  handleSearch={handleSearch}
                  detectLocation={detectLocation}
                  geoLoading={geoLoading}
                />

                <LiveLocationCard userLocation={userLocation} />

                {/* Main Search Input */}
                <div className="max-w-3xl mx-auto mb-6">
                    <Autocomplete onSearch={handleSearch} value={searchTerm} />
                </div>

                <StateFilterStrip
                  selectedState={selectedState}
                  searchTerm={searchTerm}
                  handleStateSelect={handleStateSelect}
                />

            {/* Controls Bar: Stats & View Switcher (Grid vs Table) */}
            <div className="flex items-center justify-between mb-6 px-1">
                <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {loading ? 'Searching meteorological database...' : `Found ${cities.length} Cities`}
                    </span>
                    {searchTerm && (
                        <span className="text-xs bg-blue-50 border border-blue-200 text-blue-800 px-2.5 py-0.5 rounded-full font-bold">
                            Query: "{searchTerm}"
                        </span>
                    )}
                </div>

                {/* View Switcher Buttons */}
                <div className="flex items-center bg-white border border-slate-200/90 rounded-xl p-1 gap-1 shadow-2xs">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            viewMode === 'grid'
                                ? 'bg-slate-950 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-950'
                        }`}
                        title="Grid Cards View"
                    >
                        <FontAwesomeIcon icon={faThLarge} className="text-xs" />
                        <span className="hidden sm:inline">Grid Cards</span>
                    </button>

                    <button
                        onClick={() => setViewMode('table')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            viewMode === 'table'
                                ? 'bg-slate-950 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-950'
                        }`}
                        title="Table Data View"
                    >
                        <FontAwesomeIcon icon={faList} className="text-xs" />
                        <span className="hidden sm:inline">Table View</span>
                    </button>
                </div>
            </div>

            {/* LOADING STATE */}
            {loading ? (
                <div className="py-20 text-center text-slate-600">
                    <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-sm font-bold text-slate-800">Loading cities database...</span>
                    </div>
                </div>
            ) : sortedCities.length === 0 ? (
                <div className="editorial-card rounded-2xl p-16 text-center text-slate-600 border border-slate-200">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <span className="text-4xl">📍</span>
                        <span className="text-lg font-bold text-slate-950">No matching cities found</span>
                        <span className="text-xs text-slate-600 font-medium">Try searching for another city name or select an Indian state from above.</span>
                    </div>
                </div>
            ) : viewMode === 'grid' ? (
                /* HUMAN UI/UX SENIOR DESIGNER LIGHT CARDS VIEW */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
                    {sortedCities.map((city, index) => {
                        const weatherUrl = `/weather/${city.coordinates.lat}/${city.coordinates.lon}?name=${encodeURIComponent(city.name)}&country=${encodeURIComponent(city.cou_name_en || '')}&countryCode=${city.country_code || ''}&admin1=${encodeURIComponent(city.admin1_code || '')}`;
                        const isIndia = city.country_code === 'IN';
                        const stateName = isIndia ? (INDIAN_STATES[city.admin1_code] || city.admin1_code) : city.admin1_code;

                        return (
                            <Link
                                key={city.geoname_id || index}
                                to={weatherUrl}
                                className="liquid-glass-card rounded-2xl p-5 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Card Header & State Badge */}
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                                            {city.name}
                                        </h3>
                                        {stateName && (
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border flex-shrink-0 ${
                                                isIndia 
                                                    ? 'bg-slate-100 text-slate-700 border-slate-200/80' 
                                                    : 'bg-slate-100 text-slate-600 border-slate-200/60'
                                            }`}>
                                                {isIndia && <span className="mr-1">🇮🇳</span>}
                                                {stateName}
                                            </span>
                                        )}
                                    </div>

                                    {/* Country Subtitle */}
                                    <div className="text-xs text-slate-500 font-medium mb-5">
                                        {city.cou_name_en}
                                    </div>

                                    {/* Human Designer Data Columns */}
                                    <div className="grid grid-cols-2 gap-3 text-xs mb-5">
                                        <div>
                                            <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-0.5">
                                                Population
                                            </span>
                                            <span className="font-bold text-slate-800 font-mono-code text-sm">
                                                {formatPopulation(city.population)}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-0.5">
                                                Coordinates
                                            </span>
                                            <span className="font-semibold text-slate-700 font-mono-code text-[11px]">
                                                {city.coordinates.lat.toFixed(2)}°, {city.coordinates.lon.toFixed(2)}°
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Micro-Animated Footer Link */}
                                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                                    <span>View Forecast</span>
                                    <FontAwesomeIcon icon={faArrowRight} className="text-[11px] group-hover:translate-x-1 transition-transform text-slate-400 group-hover:text-blue-600" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            ) : (
                /* TABLE DATA VIEW */
                <div className="editorial-card rounded-2xl overflow-hidden border border-slate-200/90 mb-12 shadow-xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 bg-slate-100/90 text-slate-700 text-xs uppercase font-extrabold tracking-wider select-none">
                                    <th
                                        className="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors"
                                        onClick={() => requestSort('name')}
                                    >
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faBuilding} className="text-slate-500" />
                                            <span>City Name</span>
                                            {renderSortIndicator('name')}
                                        </div>
                                    </th>
                                    <th
                                        className="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors"
                                        onClick={() => requestSort('admin1_code')}
                                    >
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-slate-500" />
                                            <span>State / Region</span>
                                            {renderSortIndicator('admin1_code')}
                                        </div>
                                    </th>
                                    <th
                                        className="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors"
                                        onClick={() => requestSort('cou_name_en')}
                                    >
                                        <span>Country</span>
                                        {renderSortIndicator('cou_name_en')}
                                    </th>
                                    <th
                                        className="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors"
                                        onClick={() => requestSort('population')}
                                    >
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faUsers} className="text-slate-500" />
                                            <span>Population</span>
                                            {renderSortIndicator('population')}
                                        </div>
                                    </th>
                                    <th
                                        className="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors"
                                        onClick={() => requestSort('timezone')}
                                    >
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faClock} className="text-slate-500" />
                                            <span>Timezone</span>
                                            {renderSortIndicator('timezone')}
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-right">
                                        <span>Forecast</span>
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 text-sm font-medium">
                                {sortedCities.map((city, index) => {
                                    const weatherUrl = `/weather/${city.coordinates.lat}/${city.coordinates.lon}?name=${encodeURIComponent(city.name)}&country=${encodeURIComponent(city.cou_name_en || '')}&countryCode=${city.country_code || ''}&admin1=${encodeURIComponent(city.admin1_code || '')}`;
                                    const isIndia = city.country_code === 'IN';
                                    const stateName = isIndia ? (INDIAN_STATES[city.admin1_code] || city.admin1_code) : city.admin1_code;

                                    return (
                                        <tr
                                            key={city.geoname_id || index}
                                            className="hover:bg-blue-50/50 transition-colors duration-150 group"
                                        >
                                            <td className="px-6 py-4 font-bold text-slate-950">
                                                <Link
                                                    to={weatherUrl}
                                                    className="hover:text-blue-600 transition-colors"
                                                >
                                                    {city.name}
                                                </Link>
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {stateName ? (
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                                                        isIndia 
                                                            ? 'bg-blue-50 text-blue-800 border-blue-200/80 shadow-2xs' 
                                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                                    }`}>
                                                        {isIndia && <span className="mr-1">🇮🇳</span>}
                                                        {stateName}
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-400 font-mono-code text-xs">-</span>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-slate-700 font-semibold">
                                                {city.cou_name_en}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-slate-800 font-mono-code text-xs font-bold">
                                                <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                                    {formatPopulation(city.population)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-slate-600 text-xs font-mono-code">
                                                {city.timezone}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <Link
                                                    to={weatherUrl}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold shadow-2xs transition-colors"
                                                >
                                                    <span>View Weather</span>
                                                    <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            </div>
        </div>
    </WeatherAtmosphereBg>
    );
};

export default CityTable;






