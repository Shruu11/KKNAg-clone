"use client";

import { useEffect, useState } from "react";

/**
 * Number of carousel slides visible at the current viewport width.
 * `config` maps max-widths to counts, e.g. { 640: 1, 1024: 2 }; `desktop` applies above them all.
 */
export default function usePerView(desktop, config = {}) {
  const [perView, setPerView] = useState(desktop);

  useEffect(() => {
    const widths = Object.keys(config)
      .map(Number)
      .sort((a, b) => a - b);
    const update = () => {
      const w = window.innerWidth;
      const match = widths.find((bp) => w <= bp);
      setPerView(match === undefined ? desktop : config[match]);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
    // config is a static literal at each call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desktop]);

  return perView;
}
