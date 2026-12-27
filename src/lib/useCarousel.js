"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Index state for a looping carousel with optional autoplay.
 * `count` is the number of reachable positions; autoplay pauses while hovered or focused.
 */
export default function useCarousel(count, { interval = 0 } = {}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const safeCount = Math.max(count, 1);

  const next = useCallback(() => setIndex((i) => (i + 1) % safeCount), [safeCount]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + safeCount) % safeCount), [safeCount]);
  const goTo = useCallback((i) => setIndex(((i % safeCount) + safeCount) % safeCount), [safeCount]);

  // Keep the index in range when the number of positions changes (e.g. on resize).
  const current = Math.min(index, safeCount - 1);

  useEffect(() => {
    if (!interval || paused || safeCount < 2) return undefined;
    const id = window.setInterval(next, interval);
    return () => window.clearInterval(id);
  }, [interval, paused, next, safeCount]);

  const pauseHandlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };

  return { index: current, next, prev, goTo, pauseHandlers };
}
