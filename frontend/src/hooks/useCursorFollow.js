import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tracks the cursor's x position over an element without re-rendering.
 *
 * The position is written to a `--cursor-x` CSS variable on `ref` once per
 * animation frame, so children can follow the cursor with a GPU-friendly
 * transform. `active` flips to true on first hover, letting callers defer
 * loading heavy assets (like GIFs) until they are actually needed.
 */
export function useCursorFollow() {
  const ref = useRef(null);
  const frame = useRef(0);
  const [active, setActive] = useState(false);

  const onMouseMove = useCallback((e) => {
    const x = e.clientX;
    setActive(true);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty("--cursor-x", `${x}px`);
    });
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { ref, active, onMouseMove };
}
