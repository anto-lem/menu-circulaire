"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LightRays = dynamic(() => import("./LightRays"), { ssr: false });

/**
 * La lumière de fenêtre est un effet WebGL : on la réserve aux écrans larges,
 * on la saute si l'animation est réduite et on la démarre seulement quand le
 * navigateur est libre, pour ne pas ralentir l'arrivée sur la page.
 */
export default function LightRaysLazy({ background }: { background?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const large = window.matchMedia("(min-width: 761px)").matches;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!large || reduit) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setShow(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setShow(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  return show ? <LightRays background={background} /> : null;
}
