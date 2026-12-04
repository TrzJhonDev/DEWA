'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';
import type { Venue as VenueData } from '../schema';

/** Enlaces directos a las apps de mapas: no cargamos mapas pesados dentro de la invitación. */
export function mapLinks({ lat, lng }: Pick<VenueData, 'lat' | 'lng'>) {
  return {
    google: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    waze: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
  };
}

/** Escenas 6 y 7: ceremonia y recepción, cada una con su tarjeta y botones de mapa. */
export function Venue({ v }: { v: VenueData }) {
  const root = useRef<HTMLElement>(null);
  const { google, waze } = mapLinks(v);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // La tarjeta gira como una puerta al entrar en pantalla (sin scrub: se reproduce una vez).
        gsap.from('.venue-card', {
          rotateY: -90,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="scene [perspective:1200px]">
      <div className="venue-card w-full max-w-md rounded-3xl border border-ink/15 bg-surface-2/70 p-8 text-center shadow-2xl shadow-black/40">
        <p className="tracking-[0.3em] text-accent uppercase">{v.title}</p>
        <h2 className="mt-3 font-serif text-title leading-tight text-balance">{v.name}</h2>
        <p className="mt-2 opacity-80">{v.address}</p>
        <p className="mt-4 text-2xl tabular-nums">{v.time} h</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={google}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${v.name} en Google Maps`}
            className="rounded-full bg-accent py-3 font-semibold text-surface"
          >
            Google Maps
          </a>
          <a
            href={waze}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${v.name} en Waze`}
            className="rounded-full border border-accent py-3 text-accent"
          >
            Waze
          </a>
        </div>
      </div>
    </section>
  );
}
