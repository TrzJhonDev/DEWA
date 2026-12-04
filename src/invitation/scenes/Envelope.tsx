'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap';
import { useLenis } from '../motion/SmoothScroll';

type Props = {
  name: string;
  /** Al tocar el sobre (dentro del gesto: aquí se puede iniciar el audio). */
  onOpen: () => void;
  /** Cuando el sobre empieza a desvanecerse y ya se ve la escena de abajo. */
  onReveal: () => void;
};

/**
 * Escena 1: sobre cerrado a pantalla completa. Al tocarlo se abre en 3D,
 * arranca la música (dentro del gesto del usuario) y se libera el scroll.
 */
export function Envelope({ name, onOpen, onReveal }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'gone'>('closed');
  const gone = phase === 'gone';
  const lenis = useLenis();

  // Mientras el sobre esté en pantalla: página arriba del todo y scroll bloqueado.
  // Depende de `lenis` porque Lenis se crea después del primer render.
  useEffect(() => {
    if (gone) return;
    const html = document.documentElement;
    history.scrollRestoration = 'manual'; // al recargar, no reaparecer a media invitación
    window.scrollTo(0, 0);
    html.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      html.style.overflow = '';
      lenis?.start();
      // Al volver la barra de scroll cambia el ancho útil: recalcular posiciones de ScrollTrigger.
      ScrollTrigger.refresh();
    };
  }, [lenis, gone]);

  // Indicación "Toca para abrir" que respira.
  useGSAP(
    () => {
      gsap.to('.env-hint', { opacity: 0.35, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    },
    { scope: root },
  );

  const { contextSafe } = useGSAP({ scope: root });

  const open = contextSafe(() => {
    if (phase !== 'closed') return;
    setPhase('opening');
    onOpen(); // ← la música arranca aquí, dentro del toque

    const done = () => setPhase('gone'); // React quita el sobre; nunca borrar nodos a mano
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      onReveal();
      gsap.to('.env-overlay', { autoAlpha: 0, duration: 0.6, onComplete: done });
      return;
    }

    // Duración total ≈ 2.6 s (meta: menos de 3 s desde el toque hasta ver la invitación).
    gsap
      .timeline({ onComplete: done })
      .to('.env-hint', { autoAlpha: 0, duration: 0.3, overwrite: true })
      .to('.env-seal', { scale: 1.3, autoAlpha: 0, duration: 0.4, ease: 'back.in(2)' }, '<')
      .to('.env-flap', { rotateX: 180, duration: 0.8, ease: 'power3.inOut' }, '-=0.1')
      .set('.env-flap', { zIndex: 0 })
      .to('.env-letter', { yPercent: -60, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .to('.env-case', { yPercent: 140, duration: 0.7, ease: 'power3.in' }, '+=0.05')
      .to('.env-letter', { yPercent: -30, scale: 5, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, '<0.15')
      .addLabel('reveal', '-=0.25')
      .call(onReveal, undefined, 'reveal')
      .to('.env-overlay', { autoAlpha: 0, duration: 0.35 }, 'reveal');
  });

  if (gone) return null;

  return (
    <div ref={root}>
      <div className="env-overlay [--env-flap:var(--c-env-flap,1.5)] [--env-paper:var(--c-envelope,var(--c-bg-2))] [--env-pocket:var(--c-env-pocket,1.25)] fixed inset-0 z-40 grid place-items-center overflow-hidden bg-surface">
        {/* Mismo cielo que el fondo animado, con un resplandor dorado detrás del sobre */}
        <div aria-hidden="true" className="ambient-sky" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[min(130vw,42rem)] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-accent)_20%,transparent),transparent_60%)]"
        />
        <button
          type="button"
          onClick={open}
          disabled={phase !== 'closed'}
          aria-label={`Abrir la invitación de ${name}`}
          className="relative aspect-[3/2] w-[82vw] max-w-md cursor-pointer [perspective:1200px]"
        >
          {/* Parte trasera del sobre */}
          <div className="env-case absolute inset-0 rounded-md bg-(--env-paper) shadow-2xl shadow-black/60" />

          {/* Tarjeta interior */}
          <div aria-hidden="true" className="env-letter absolute inset-x-[6%] top-[6%] z-10 grid h-[88%] place-items-center rounded-sm bg-ink text-surface">
            <span className="honoree-name font-display text-[length:calc(var(--name-scale,1)*clamp(2rem,11vw,3.5rem))] leading-none">{name}</span>
          </div>

          {/* Bolsillo delantero (forma de V) */}
          <div className="env-case absolute inset-0 z-20 rounded-md bg-(--env-paper) brightness-(--env-pocket) [clip-path:polygon(0_0,50%_52%,100%_0,100%_100%,0_100%)]" />

          {/* Solapa que se abre en 3D */}
          <div className="env-flap absolute inset-x-0 top-0 z-30 h-[58%] origin-top bg-(--env-paper) brightness-(--env-flap) [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]" />

          {/* Sello de lacre con la inicial */}
          <div aria-hidden="true" className="env-seal absolute top-[58%] left-1/2 z-40 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent font-display text-3xl text-surface shadow-lg shadow-black/50 ring-4 ring-accent/40">
            {name.charAt(0)}
          </div>
        </button>

        <p className="env-hint absolute bottom-[12svh] text-sm tracking-[0.3em] text-ink uppercase" aria-hidden="true">
          Toca para abrir
        </p>
      </div>
    </div>
  );
}
