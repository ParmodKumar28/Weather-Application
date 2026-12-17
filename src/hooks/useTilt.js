import { useCallback } from "react";

const MAX_DEGREES = 5;

// Writes CSS variables straight to the element, so pointer moves don't re-render React.
export default function useTilt() {
  const onPointerMove = useCallback((event) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = event.currentTarget;
    const { left, top, width, height } = card.getBoundingClientRect();
    // -0.5 to 0.5, measured from the centre of the card.
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;

    card.style.setProperty("--tilt-x", `${-y * MAX_DEGREES}deg`);
    card.style.setProperty("--tilt-y", `${x * MAX_DEGREES}deg`);
    card.style.setProperty("--shift-x", `${x * 24}px`);
    card.style.setProperty("--shift-y", `${y * 16}px`);
  }, []);

  const onPointerLeave = useCallback((event) => {
    const card = event.currentTarget;
    ["--tilt-x", "--tilt-y", "--shift-x", "--shift-y"].forEach((name) =>
      card.style.removeProperty(name)
    );
  }, []);

  return { onPointerMove, onPointerLeave };
}
