import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { INDIAN_STATES } from "../../constants/indianStates";

const STATE_NAMES = Object.values(INDIAN_STATES).sort();

export default function StateSelect({ value, onChange }) {
  const selected =
    STATE_NAMES.find((name) => name.toLowerCase() === value.toLowerCase()) ?? "";

  // The native arrow can't be positioned, so it is replaced with an icon.
  return (
    <div className="relative">
      <select
        value={selected}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Filter by Indian state"
        className="btn max-w-[12rem] cursor-pointer appearance-none pr-10"
      >
        <option value="">All states</option>
        {STATE_NAMES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      <FontAwesomeIcon
        icon={faChevronDown}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-500"
      />
    </div>
  );
}
