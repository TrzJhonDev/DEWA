'use client';
import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from './gsap';

/**
 * Entradas al hacer scroll para todo elemento con `data-reveal` dentro de `scope`:
 * sube, se enfoca (sin desenfoque) y aparece; los que entran juntos lo hacen en cascada.
 * `data-reveal="scale"` crece en lugar de subir (para círculos, iconos, tarjetas pequeñas).
 * Con "Reducir movimiento" no se toca nada: el contenido se ve desde el inicio.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const up = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="scale"])');
        const pop = gsap.utils.toArray<HTMLElement>('[data-reveal="scale"]');
        gsap.set(up, { autoAlpha: 0, y: 40, filter: 'blur(6px)' });
        gsap.set(pop, { autoAlpha: 0, scale: 0.4 });

        ScrollTrigger.batch(up, {
          start: 'top 88%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.1,
              ease: 'power3.out',
              stagger: 0.12,
              clearProps: 'filter',
            }),
        });
        ScrollTrigger.batch(pop, {
          start: 'top 90%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.1 }),
        });
      });
    },
    { scope },
  );
}
