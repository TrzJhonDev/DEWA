'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';

type Item = { time: string; label: string };

/** Escena 8: línea de tiempo cuya línea dorada se dibuja (y se borra) con el scroll. */
export function Itinerary({ items }: { items: Item[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // scrub: la línea crece al bajar y se recoge al subir.
        // (Se usa scaleY en lugar de DrawSVG: es exacto aunque la lista cambie de alto y solo anima transform.)
        gsap.from('.itin-line', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.itin-list', start: 'top 60%', end: 'bottom 60%', scrub: true },
        });
        gsap.utils.toArray<HTMLElement>('.itin-item').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            x: 30,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' },
          });
        });
      });
    },
    { scope: root },
  );

  if (items.length === 0) return null;

  return (
    <section ref={root} className="scene">
      <div className="w-full max-w-md">
        <h2 className="mb-10 text-center font-serif text-title">Itinerario</h2>
        <div className="itin-list relative">
          {/* Línea vertical a la altura de la lista, centrada bajo los puntos (10 px). */}
          <div className="itin-line absolute top-0 left-[9px] h-full w-0.5 origin-top bg-accent" aria-hidden="true" />
          <ol className="space-y-10">
            {items.map((it) => (
              <li key={it.time + it.label} className="itin-item relative pl-12">
                <span
                  className="absolute top-2 left-0 size-5 rounded-full border-2 border-accent bg-surface"
                  aria-hidden="true"
                />
                <time className="block text-sm tracking-[0.3em] text-accent tabular-nums">{it.time} h</time>
                <span className="font-serif text-[clamp(1.5rem,6vw,2rem)] leading-tight">{it.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
