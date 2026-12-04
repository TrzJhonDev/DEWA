'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap';

type Item = { time: string; label: string };

/**
 * Escena 8: línea de tiempo. La línea dorada se dibuja (y se borra) con el scroll
 * y cada punto se enciende cuando la línea lo alcanza.
 */
export function Itinerary({ items }: { items: Item[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // scrub: la línea crece al bajar y se recoge al subir.
        // (scaleY en lugar de DrawSVG: es exacto aunque la lista cambie de alto y solo anima transform.)
        gsap.from('.itin-line', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.itin-list', start: 'top 60%', end: 'bottom 60%', scrub: true },
        });
        gsap.utils.toArray<HTMLElement>('.itin-item').forEach((el) => {
          gsap.from(el.querySelector('.itin-body'), {
            autoAlpha: 0,
            x: 40,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' },
          });
          // El punto se enciende cuando la línea (que avanza hasta el 60 % de la pantalla) llega a él.
          ScrollTrigger.create({ trigger: el, start: 'top 60%', toggleClass: 'is-on' });
        });
      });
      // Con movimiento reducido todos los puntos se ven encendidos.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray<HTMLElement>('.itin-item').forEach((el) => el.classList.add('is-on'));
      });
    },
    { scope: root },
  );

  if (items.length === 0) return null;

  return (
    <section ref={root} className="scene">
      <div className="w-full max-w-lg">
        <p data-reveal className="eyebrow">
          Programa
        </p>
        <h2 data-reveal className="mt-4 mb-14 text-center font-serif text-title">
          Itinerario
        </h2>
        <div className="itin-list relative">
          {/* Línea vertical a la altura de la lista, centrada bajo los puntos. */}
          <div className="absolute top-0 left-[13px] h-full w-0.5 bg-ink/10" aria-hidden="true" />
          <div
            className="itin-line absolute top-0 left-[13px] h-full w-0.5 origin-top bg-gradient-to-b from-accent via-accent to-soft shadow-[0_0_12px_var(--c-accent)]"
            aria-hidden="true"
          />
          <ol className="space-y-8">
            {items.map((it) => (
              <li key={it.time + it.label} className="itin-item group relative pl-14">
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-0 grid size-7 place-items-center rounded-full border-2 border-accent/50 bg-surface transition-all duration-500 group-[.is-on]:scale-110 group-[.is-on]:border-accent group-[.is-on]:shadow-[0_0_18px_var(--c-accent)]"
                >
                  <span className="size-2.5 scale-0 rounded-full bg-accent transition-transform duration-500 group-[.is-on]:scale-100" />
                </span>
                <div className="itin-body card-glass card-hover rounded-2xl px-6 py-4">
                  <time className="block text-sm tracking-[0.3em] text-accent tabular-nums">{it.time} h</time>
                  <span className="mt-1 block font-serif text-[clamp(1.5rem,6vw,2rem)] leading-tight">{it.label}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
