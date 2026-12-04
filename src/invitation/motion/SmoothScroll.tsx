'use client';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { createContext, useContext, useEffect, useState } from 'react';
import { gsap, ScrollTrigger } from './gsap';
import { useReducedMotion } from './useReducedMotion';

const LenisCtx = createContext<Lenis | null>(null);

/** La instancia de Lenis, o `null` si hay movimiento reducido (scroll nativo). */
export const useLenis = () => useContext(LenisCtx);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Con movimiento reducido usamos el scroll nativo del navegador.
    if (reduced) return;

    const l = new Lenis({ lerp: 0.09 });
    l.on('scroll', ScrollTrigger.update); // ScrollTrigger se entera de cada movimiento
    const tick = (time: number) => l.raf(time * 1000); // GSAP da segundos; Lenis espera ms
    gsap.ticker.add(tick); // un solo reloj para scroll y animaciones
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis solo existe en el navegador; se comparte por contexto tras montarse
    setLenis(l);

    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>;
}
