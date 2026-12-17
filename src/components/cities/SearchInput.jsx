import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";

// "/" focuses the field, Esc clears it.
export default function SearchInput({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const input = inputRef.current;
      const isFocused = document.activeElement === input;

      if (event.key === "/" && !isFocused) {
        event.preventDefault();
        input.focus();
      } else if (event.key === "Escape" && isFocused) {
        onChange("");
        input.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onChange]);

  const handleClear = () => {
    onChange("");
    inputRef.current.focus();
  };

  return (
    <div className="relative">
      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search cities"
        placeholder="Search a city, state or country"
        className="w-full rounded-2xl border border-white/70 bg-white/80 py-3 shadow-[0_8px_30px_rgb(15_23_42/0.08)] backdrop-blur-xl transition duration-300 pl-11 pr-12 text-base outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15"
      />
      {value ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 h-7 w-7 -translate-y-1/2 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      ) : (
        <kbd className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-400 sm:block">
          /
        </kbd>
      )}
    </div>
  );
}
