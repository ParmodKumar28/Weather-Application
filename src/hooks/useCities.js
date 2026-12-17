import { useEffect, useState } from "react";
import { fetchCities } from "../services/api";

const DEBOUNCE_MS = 300;

export default function useCities(searchTerm) {
  const [state, setState] = useState({ cities: [], total: 0, loading: true, error: false });

  useEffect(() => {
    const controller = new AbortController();
    setState((previous) => ({ ...previous, loading: true, error: false }));

    const timer = setTimeout(async () => {
      try {
        const result = await fetchCities(searchTerm, controller.signal);
        setState({ ...result, loading: false, error: false });
      } catch (error) {
        if (error.name === "AbortError") return;
        setState({ cities: [], total: 0, loading: false, error: true });
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  return state;
}
