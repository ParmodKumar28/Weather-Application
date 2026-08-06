import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';

// AutoComplete functional component with keyboard shortcuts and editorial light styling
const Autocomplete = ({ onSearch, value = '' }) => {
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Keyboard shortcut listener (/ to focus, Esc to clear)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        setInputValue('');
        onSearch('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearch]);

  const handleChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    onSearch(val);
  };

  const handleClear = () => {
    setInputValue('');
    onSearch('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full group">
      <div className="relative flex items-center">
        {/* Search Icon */}
        <div className="absolute left-4 pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
          <FontAwesomeIcon icon={faSearch} className="text-base" />
        </div>

        {/* Text Input */}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Search city or Indian state (e.g. Mumbai, Delhi, Maharashtra, Punjab)..."
          className="w-full pl-11 pr-20 py-4 rounded-2xl editorial-input text-slate-950 font-medium placeholder-slate-400 text-sm sm:text-base focus:outline-none shadow-sm transition-all duration-200"
        />

        {/* Clear Button & Keyboard Shortcut Badge */}
        <div className="absolute right-4 flex items-center gap-2">
          {inputValue ? (
            <button
              type="button"
              onClick={handleClear}
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-950 flex items-center justify-center transition-all"
              title="Clear search (Esc)"
            >
              <FontAwesomeIcon icon={faTimes} className="text-xs" />
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono-code font-bold text-slate-500 bg-slate-100 border border-slate-300/80 px-2 py-0.5 rounded-md">
              <span>Press</span>
              <kbd className="bg-slate-200 text-slate-900 font-bold px-1 py-0.2 rounded text-[10px]"> / </kbd>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Autocomplete;





