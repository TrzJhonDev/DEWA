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
      <div className="venue-card card-glass card-hover w-full max-w-md px-7 py-10 text-center sm:px-10">
        {/* Icono: iglesia/copa según el tipo de lugar */}
        <div className="mx-auto grid size-16 place-items-center rounded-full border border-accent/50 bg-accent/10 text-accent">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {v.kind === 'ceremony' ? (
              <path d="M12 2v4M10 4h4M6 21V11l6-5 6 5v10M4 21h16M10 21v-4a2 2 0 0 1 4 0v4" />
            ) : (
              <path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3ZM12 13v7M8.5 21h7M9 7h6" />
            )}
          </svg>
        </div>
        <p className="eyebrow mt-6">{v.title}</p>
        <h2 className="mt-4 font-serif text-title leading-tight text-balance">{v.name}</h2>
        <p className="mt-3 text-ink/75">{v.address}</p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/40 px-5 py-2 text-xl tabular-nums">
          <svg viewBox="0 0 24 24" className="size-5 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" strokeLinecap="round" />
          </svg>
          {v.time} h
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <a
            href={google}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${v.name} en Google Maps`}
            className="btn-gold py-3"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            Google Maps
          </a>
          <a
            href={waze}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${v.name} en Waze`}
            className="btn-ghost py-3"
          >
            Waze
          </a>
        </div>
      </div>
    </section>
  );
}
